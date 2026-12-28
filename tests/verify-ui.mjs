import fs from "fs";
import path from "path";
import { chromium } from "playwright-core";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const BASE_URL = process.env.VERIFY_URL || "http://127.0.0.1:3000";
const OUT_DIR =
  process.env.SCREENSHOT_DIR ||
  "C:\\Users\\PREDATOR\\.gemini\\antigravity\\brain\\bbd8b912-bf51-4dae-a4e1-32405ab9bc5e\\screenshots";
const PHASE_TAG = process.env.PHASE_TAG || "phase1";
const ROUTES = (process.env.ROUTES || "/").split(",").map((r) => r.trim());

const VIEWPORTS = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

const summary = { baseUrl: BASE_URL, phase: PHASE_TAG, checks: [] };

try {
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("requestfailed", (req) => {
        failedRequests.push(`${req.url()} (${req.failure()?.errorText || "failed"})`);
      });

      const url = `${BASE_URL}${route}`;
      console.log(`Checking ${vp.name}: ${url}`);
      const res = await page.goto(url, { waitUntil: "load", timeout: 15000 });
      await page.waitForTimeout(500);
      await page.evaluate(() => document.fonts.ready);

      const metrics = await page.evaluate(() => {
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const loadedFonts = [...document.fonts]
          .filter((f) => f.status === "loaded")
          .map((f) => f.family);
        const bodyText = document.body.innerText;
        const waLinks = [...document.querySelectorAll('a[href*="wa.me/"]')].map(
          (a) => a.getAttribute("href")
        );
        const footerText = document.querySelector("footer")?.innerText || "";
        return {
          title: document.title,
          scrollWidth,
          innerWidth,
          overflow: scrollWidth > innerWidth,
          loadedFonts: [...new Set(loadedFonts)],
          hasName: bodyText.includes("Campus Root Consultancy"),
          hasPhone: bodyText.includes("+91 7983582759"),
          hasEmail: bodyText.includes("campusrootconsultancy@gmail.com"),
          hasAddress: bodyText.includes("Shastripuram, Agra"),
          waLinks,
          footerHasRefundPolicy: /refund/i.test(footerText),
        };
      });

      const safeRoute = route === "/" ? "home" : route.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
      const screenshotPath = path.join(OUT_DIR, `${PHASE_TAG}-${safeRoute}-${vp.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });

      let mobileDrawerTested = null;
      if (vp.name === "mobile-360" && route === "/") {
        const toggle = page.locator('button[aria-controls="mobile-nav-drawer"]');
        if ((await toggle.count()) > 0) {
          await toggle.click();
          const expanded = await toggle.getAttribute("aria-expanded");
          const drawerVisible = await page.locator("#mobile-nav-drawer").isVisible();
          const openPath = path.join(OUT_DIR, `${PHASE_TAG}-${safeRoute}-mobile-360-drawer-open.png`);
          await page.screenshot({ path: openPath, fullPage: false });
          await page.keyboard.press("Escape");
          const closedAfterEsc = !(await page.locator("#mobile-nav-drawer").isVisible());
          mobileDrawerTested = { expanded, drawerVisible, closedAfterEsc, openPath };
        }
      }

      summary.checks.push({
        route,
        viewport: vp.name,
        status: res?.status() ?? null,
        consoleErrors,
        pageErrors,
        failedRequests,
        metrics,
        mobileDrawerTested,
        screenshotPath,
      });

      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify(summary, null, 2));

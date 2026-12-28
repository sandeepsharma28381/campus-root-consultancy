import fs from "fs";
import path from "path";

const ALLOWED_EXTENSIONS = [".svg", ".png", ".webp", ".jpg", ".jpeg"];

/**
 * Checks /public/logo for a user-supplied official logo file.
 * Returns the public URL path (e.g., "/logo/logo.png") or null if missing.
 * Never redraws or recolours the provided asset.
 */
export function getLogoSrc(): string | null {
  try {
    const logoDir = path.join(process.cwd(), "public", "logo");
    if (!fs.existsSync(logoDir)) return null;

    const files = fs.readdirSync(logoDir);
    const preferred = ALLOWED_EXTENSIONS.map((ext) => `logo${ext}`);

    for (const candidate of preferred) {
      if (files.includes(candidate)) {
        return `/logo/${candidate}`;
      }
    }

    const firstImage = files.find((file) => {
      const ext = path.extname(file).toLowerCase();
      return ALLOWED_EXTENSIONS.includes(ext) && !file.startsWith(".");
    });

    return firstImage ? `/logo/${firstImage}` : null;
  } catch {
    return null;
  }
}

import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { BUSINESS } from "@/lib/constants";
import { getPublicEnv } from "@/lib/env";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const { siteUrl, gscVerification } = getPublicEnv();

export const viewport: Viewport = {
  themeColor: "#0A2940",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS.name} — Education Guidance & Admission Support in India`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Campus Root Consultancy helps students and parents across India explore academic pathways, choose suitable courses, identify institutions, and navigate admissions with online and offline counselling from Agra.",
  keywords: [
    "admission guidance in India",
    "career counselling for students",
    "university and course selection",
    "online and offline admission assistance",
    "Campus Root Consultancy",
    "education consultancy Agra",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    description:
      "Education guidance and admission support across India through online and offline counselling.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
    description:
      "Education guidance and admission support across India through online and offline counselling.",
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/Button";

const CONSENT_KEY = "crc_analytics_consent"; // "granted" | "denied"
const MINOR_KEY = "crc_is_minor"; // "true" if user indicated under 18

export function ConsentBanner({ gaMeasurementId }: { gaMeasurementId: string }) {
  const [choice, setChoice] = React.useState<"granted" | "denied" | "unset" | null>(
    null
  );
  const [isMinor, setIsMinor] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      const minorFlag = window.localStorage.getItem(MINOR_KEY) === "true";
      setIsMinor(minorFlag);
      if (saved === "granted" || saved === "denied") {
        setChoice(saved);
      } else {
        setChoice("unset");
      }
    } catch {
      setChoice("denied");
    }
  }, []);

  const decide = (value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors safely.
    }
    setChoice(value);
  };

  // Load GA4 ONLY after explicit consent AND never for under-18 users.
  const shouldLoadGa =
    Boolean(gaMeasurementId) && choice === "granted" && !isMinor;

  return (
    <>
      {shouldLoadGa ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="crc-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {choice === "unset" ? (
        <aside
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 shadow-xl sm:right-auto sm:p-5"
        >
          <p className="text-xs leading-relaxed text-navy sm:text-sm">
            We use optional analytics cookies only with your consent to understand
            site usage. Analytics never load for students under 18. See our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-forest underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Button size="sm" variant="primary" onClick={() => decide("granted")}>
              Accept Analytics
            </Button>
            <Button size="sm" variant="outline" onClick={() => decide("denied")}>
              Decline
            </Button>
          </div>
        </aside>
      ) : null}
    </>
  );
}

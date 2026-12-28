import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, PUBLIC_NAV_LINKS } from "@/lib/constants";
import { LogoWordmark } from "./LogoWordmark";

interface FooterProps {
  logoSrc: string | null;
  refundPolicyEnabled: boolean;
}

export function Footer({ logoSrc, refundPolicyEnabled }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <LogoWordmark logoSrc={logoSrc} inverted />
            <p className="text-sm font-medium text-gold">
              {BUSINESS.tagline}
            </p>
            <p className="text-sm text-white/80">
              {BUSINESS.secondaryLine}
            </p>
            <p className="text-xs leading-relaxed text-white/70">
              Independent education guidance and admission support. Final
              admission decisions rest solely with the respective institutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PUBLIC_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/apply"
                  className="text-white/85 transition-colors hover:text-gold"
                >
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & compliance */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white/85 transition-colors hover:text-gold"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-white/85 transition-colors hover:text-gold"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-white/85 transition-colors hover:text-gold"
                >
                  Disclaimer
                </Link>
              </li>
              {refundPolicyEnabled ? (
                <li>
                  <Link
                    href="/refund-policy"
                    className="text-white/85 transition-colors hover:text-gold"
                  >
                    Refund &amp; Cancellation Policy
                  </Link>
                </li>
              ) : null}
              <li>
                <Link
                  href="/data-request"
                  className="text-white/85 transition-colors hover:text-gold"
                >
                  Data Correction / Deletion
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-words [overflow-wrap:anywhere] transition-colors hover:text-gold"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/70">{BUSINESS.serviceArea}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            Policy pages are marked draft until reviewed by legal counsel.
          </p>
        </div>
      </div>
    </footer>
  );
}

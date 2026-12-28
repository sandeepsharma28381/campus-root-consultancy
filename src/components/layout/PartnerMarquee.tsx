import Link from "next/link";
import { Building2 } from "lucide-react";
import { PARTNER_UNIVERSITIES } from "@/lib/constants";

export function PartnerMarquee() {
  return (
    <section
      aria-label="Partner universities and educational partners"
      className="border-b border-navy-dark bg-navy text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row sm:items-center">
        {/* Static label */}
        <div className="relative z-10 flex shrink-0 items-center justify-center gap-2 border-b border-white/10 bg-navy-dark px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold sm:justify-start sm:border-b-0 sm:border-r sm:py-3">
          <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Our Partners</span>
        </div>

        {/* Continuous sliding strip */}
        <div className="partner-marquee-wrapper relative min-w-0 flex-1 overflow-hidden py-2">
          <div className="partner-marquee-track items-center gap-3 px-3">
            {/* Primary track */}
            {PARTNER_UNIVERSITIES.map((partner) => (
              <Link
                key={`p1-${partner.name}`}
                href={`/apply?university=${encodeURIComponent(partner.name)}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-white/15 bg-white px-3 py-1.5 text-navy shadow-xs transition-colors hover:border-gold hover:bg-gold-soft"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={36}
                  height={36}
                  loading="eager"
                  className="h-9 w-9 shrink-0 rounded-md bg-white object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <span className="whitespace-nowrap font-heading text-xs font-semibold text-navy">
                    {partner.name}
                  </span>
                  <span className="whitespace-nowrap text-[10px] font-medium text-muted">
                    {partner.location}
                  </span>
                </span>
              </Link>
            ))}

            {/* Seamless duplicate track */}
            {PARTNER_UNIVERSITIES.map((partner) => (
              <Link
                key={`p2-${partner.name}`}
                href={`/apply?university=${encodeURIComponent(partner.name)}`}
                aria-hidden="true"
                tabIndex={-1}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-white/15 bg-white px-3 py-1.5 text-navy shadow-xs transition-colors hover:border-gold hover:bg-gold-soft"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 shrink-0 rounded-md bg-white object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <span className="whitespace-nowrap font-heading text-xs font-semibold text-navy">
                    {partner.name}
                  </span>
                  <span className="whitespace-nowrap text-[10px] font-medium text-muted">
                    {partner.location}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

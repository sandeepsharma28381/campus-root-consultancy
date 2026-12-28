import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/constants";
import { getLogoSrc } from "@/lib/logo";
import {
  CORE_SERVICES,
  COURSE_CATEGORIES,
  OUR_APPROACH,
  WHY_CHOOSE_US,
} from "@/lib/content";
import { LinkButton } from "@/components/ui/Button";
import { Badge, Card, PlaceholderBlock } from "@/components/ui/Primitives";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: {
    absolute: `${BUSINESS.name} — Admission Guidance & Career Counselling in India`,
  },
  description:
    "Explore courses, shortlist institutions, and navigate admissions with Campus Root Consultancy. Online and offline education guidance from Agra serving students across India.",
};

export default function HomePage() {
  const logoSrc = getLogoSrc();

  return (
    <div>
      {/* 1. Hero */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <Badge tone="forest" className="mb-5">
              {BUSINESS.serviceArea}
            </Badge>
            <h1 className="font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
              Your Future Begins with the Right Guidance.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              At Campus Root Consultancy, we help students explore academic
              pathways, choose suitable courses, identify educational institutions
              and navigate the admission process with confidence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <LinkButton href="/services" variant="primary" size="lg">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/apply?type=counselling"
                variant="outline"
                size="lg"
              >
                Get Free Counselling
              </LinkButton>
              <LinkButton href="/apply" variant="gold" size="lg">
                Apply Now
              </LinkButton>
            </div>
            <p className="mt-6 text-xs font-medium text-muted">
              {BUSINESS.tagline} • {BUSINESS.secondaryLine}
            </p>
          </div>

          <div className="lg:col-span-5">
            {logoSrc ? (
              <div className="card-subtle flex flex-col items-center justify-center overflow-hidden bg-white p-6 sm:p-8">
                <div className="aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoSrc}
                    alt={`${BUSINESS.name} — ${BUSINESS.secondaryLine}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="mt-4 text-center text-xs font-semibold tracking-wide text-navy/80">
                  {BUSINESS.tagline}
                </p>
              </div>
            ) : (
              <PlaceholderBlock
                label="Image Placeholder — Hero Guidance Visual"
                hint="Replace with a real, permission-cleared photo in public/images/ (tracked in CONTENT_TODO.md)."
                aspectClass="aspect-[4/3]"
              />
            )}
          </div>
        </div>
      </section>

      {/* 2. Welcome */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Welcome
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Thoughtful admission support for students and parents
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Choosing a course or institution after Class 12 or graduation is a
              meaningful decision. Campus Root Consultancy, based in Shastripuram,
              Agra, supports students and families across India with structured
              information, clear comparisons, and practical application guidance—both
              online and offline.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              We provide independent guidance only. We do not guarantee admissions,
              scholarships, or placements, and final admission decisions always rest
              with the respective institutions.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Services */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                Our Services
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
                End-to-end academic and admission guidance
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <Card key={service.slug} className="flex flex-col bg-cream/40">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft text-forest">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Course Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Courses &amp; Programmes
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Explore academic pathways across levels
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
          >
            Browse all programmes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSE_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/courses#${category.slug}`}
              className="group card-subtle flex flex-col justify-between p-6 transition-colors hover:border-forest"
            >
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy group-hover:text-forest transition-colors">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest">
                Explore
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Guidance built on clarity and student wellbeing
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <Card key={item.title}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Approach */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            Our Approach
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-navy sm:text-3xl">
            Understand → Guide → Connect → Grow
          </h2>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OUR_APPROACH.map((item) => (
            <li key={item.step} className="card-subtle p-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                {item.step}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Enquiry CTA */}
      <EnquiryCtaBanner />

      {/* 8. Contact Details Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="card-subtle p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[0.9fr_0.85fr_1.45fr_1.2fr]">
            <div className="flex min-w-0 items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Phone
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-1 block text-sm font-semibold text-navy hover:text-forest"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  WhatsApp
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-semibold text-navy hover:text-forest"
                >
                  Start a chat
                </a>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="mt-1 block break-words [overflow-wrap:anywhere] text-[13px] sm:text-sm font-semibold text-navy hover:text-forest"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Address
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {BUSINESS.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

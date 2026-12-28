import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { getPublicInstitutions } from "@/lib/data";
import { formatDateIN } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge, Card } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { UniversityFilters } from "@/components/forms/UniversityFilters";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Universities & Colleges Directory",
  description:
    "Search verified universities and colleges by state, course, and study mode. Only published and verified profiles appear in the Campus Root Consultancy directory.",
};

interface UniversitiesPageProps {
  searchParams: Promise<{
    q?: string;
    state?: string;
    course?: string;
    mode?: string;
  }>;
}

export default async function UniversitiesPage({
  searchParams,
}: UniversitiesPageProps) {
  const params = await searchParams;
  const institutions = await getPublicInstitutions({
    q: params.q,
    state: params.state,
    course: params.course,
    mode: params.mode,
  });

  const hasFilters = Boolean(
    params.q || params.state || params.course || params.mode
  );

  return (
    <div>
      <PageHeader
        eyebrow="Universities & Colleges"
        title="Verified institutions directory"
        description="Only institutions that have been manually verified and published appear here. We do not publish unverified rankings, fees, or claimed partnerships."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Universities & Colleges" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="card-subtle p-6 text-sm text-muted">
              Loading filters...
            </div>
          }
        >
          <UniversityFilters />
        </Suspense>

        <div className="mt-8">
          {institutions.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {institutions.map((inst) => (
                <Card key={inst.id} className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="forest">Verified</Badge>
                      {inst.last_verified_at ? (
                        <span className="text-[11px] text-muted">
                          Verified {formatDateIN(inst.last_verified_at)}
                        </span>
                      ) : null}
                    </div>
                    <h2 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {inst.name}
                    </h2>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="h-4 w-4 text-forest" aria-hidden="true" />
                      {inst.city}, {inst.state}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {inst.study_modes.map((mode) => (
                        <Badge key={mode} tone="neutral">
                          {mode}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/universities/${inst.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-forest hover:text-forest-dark"
                  >
                    View profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <div className="card-subtle mx-auto max-w-2xl px-6 py-14 text-center sm:px-10">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest">
                <Building2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-semibold text-navy sm:text-2xl">
                {hasFilters
                  ? "No verified institutions match those filters"
                  : "Verified institution profiles are being prepared"}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                {hasFilters
                  ? "Try clearing one or more filters, or send us an enquiry telling us which state or course you are exploring."
                  : "To keep this directory accurate and trustworthy, we only display universities and colleges after manually verifying their official website, admission contact, courses, and fees. You can still reach out for personalised guidance anytime."}
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <LinkButton href="/apply?type=counselling" variant="gold">
                  Request Guidance
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                {hasFilters ? (
                  <LinkButton href="/universities" variant="outline">
                    Reset Filters
                  </LinkButton>
                ) : (
                  <LinkButton href="/courses" variant="outline">
                    Explore Courses
                  </LinkButton>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}

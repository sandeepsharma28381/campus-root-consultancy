import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, MapPin, Phone, CalendarCheck, ArrowRight } from "lucide-react";
import { getPublicInstitutionBySlug } from "@/lib/data";
import { formatDateIN } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge, Card } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

interface UniversityDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: UniversityDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublicInstitutionBySlug(slug);
  if (!result) return { title: "Institution Not Found" };

  return {
    title: result.institution.seo_title || result.institution.name,
    description:
      result.institution.seo_description ||
      `Verified profile for ${result.institution.name}, ${result.institution.city}, ${result.institution.state}.`,
  };
}

export default async function UniversityDetailPage({
  params,
}: UniversityDetailProps) {
  const { slug } = await params;
  const result = await getPublicInstitutionBySlug(slug);
  if (!result) notFound();

  const { institution, courses } = result;

  return (
    <div>
      <PageHeader
        eyebrow="Verified Institution"
        title={institution.name}
        description={institution.overview || undefined}
        badge={
          institution.last_verified_at
            ? `Last verified: ${formatDateIN(institution.last_verified_at)}`
            : "Verified profile"
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Universities", href: "/universities" },
          { label: institution.name },
        ]}
      >
        <LinkButton
          href={`/apply?university=${encodeURIComponent(institution.name)}`}
          variant="gold"
        >
          Enquire About This Institution
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </LinkButton>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-semibold text-navy">
                Profile Summary
              </h2>
              <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-cream/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Location
                  </dt>
                  <dd className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-navy">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>
                      {institution.address
                        ? `${institution.address}, `
                        : ""}
                      {institution.city}, {institution.state}
                    </span>
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Study Modes
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {institution.study_modes.map((mode) => (
                      <Badge key={mode} tone="forest">
                        {mode}
                      </Badge>
                    ))}
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4 sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Eligibility Summary
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-navy">
                    {institution.eligibility_summary ||
                      "Confirm programme-specific eligibility directly with the institution."}
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4 sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Verified Fees
                  </dt>
                  <dd className="mt-1.5 text-sm text-navy">
                    {institution.fees_verified && institution.fees_display
                      ? institution.fees_display
                      : "Not listed — confirm official fee structure directly with the institution."}
                  </dd>
                </div>
              </dl>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-semibold text-navy">
                Courses Listed
              </h2>
              {courses.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="rounded-full border border-line bg-cream px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-forest hover:text-forest"
                    >
                      {course.short_code || course.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Linked courses have not been published yet.
                </p>
              )}
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <Card className="space-y-4 p-6">
              <h2 className="font-heading text-lg font-semibold text-navy">
                Official Details
              </h2>
              {institution.official_website ? (
                <a
                  href={institution.official_website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
                >
                  Official Website
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-sm text-muted">Official website not listed.</p>
              )}

              {institution.admission_contact ? (
                <div className="flex items-start gap-2 text-sm text-navy">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{institution.admission_contact}</span>
                </div>
              ) : null}

              {institution.last_verified_at ? (
                <div className="flex items-center gap-2 border-t border-line pt-4 text-xs text-muted">
                  <CalendarCheck className="h-4 w-4 text-forest" aria-hidden="true" />
                  <span>Last verified: {formatDateIN(institution.last_verified_at)}</span>
                </div>
              ) : null}
            </Card>
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}

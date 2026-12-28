import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Info } from "lucide-react";
import { STATIC_COURSES } from "@/lib/content";
import { getPublicCourseBySlug } from "@/lib/data";
import { formatDateIN } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge, Card } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

interface CourseDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return STATIC_COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CourseDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getPublicCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };

  return {
    title: `${course.name} — Course Overview`,
    description: `${course.overview} Explore eligibility, admission process, and study modes with Campus Root Consultancy.`,
  };
}

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { slug } = await params;
  const course = await getPublicCourseBySlug(slug);

  if (!course) notFound();

  return (
    <div>
      <PageHeader
        eyebrow={course.categoryName}
        title={course.name}
        description={course.overview}
        badge={
          course.isVerified
            ? "Verified Programme Details"
            : "Overview shell — confirm specifics with institution"
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: course.shortCode || course.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton
            href={`/apply?course=${encodeURIComponent(course.shortCode || course.name)}`}
            variant="gold"
          >
            Enquire About {course.shortCode || "This Course"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton href="/courses" variant="outline">
            All Courses
          </LinkButton>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-semibold text-navy">
                Key Programme Information
              </h2>
              <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-cream/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Duration
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-navy">
                    {course.duration}
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Study Mode
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {course.studyModes.map((mode) => (
                      <Badge key={mode} tone="forest">
                        {mode}
                      </Badge>
                    ))}
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4 sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Eligibility
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-navy">
                    {course.eligibility}
                  </dd>
                </div>

                <div className="rounded-xl bg-cream/70 p-4 sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Fees
                  </dt>
                  {course.feesVerified && course.feesDisplay ? (
                    <dd className="mt-1.5 text-sm font-medium text-navy">
                      {course.feesDisplay}
                      {course.feesLastVerifiedAt ? (
                        <span className="mt-1 block text-xs text-muted">
                          Last verified: {formatDateIN(course.feesLastVerifiedAt)}
                        </span>
                      ) : null}
                    </dd>
                  ) : (
                    <dd className="mt-1.5 text-sm text-muted">
                      Not published — fees are displayed only once verified from an
                      official institution source.
                    </dd>
                  )}
                </div>
              </dl>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-semibold text-navy">
                General Admission Process
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {course.admissionProcess}
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold-soft/60 p-4 text-xs leading-relaxed text-navy">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Campus Root Consultancy provides guidance only. Eligibility criteria,
                  seat availability, deadlines, and final admission decisions rest
                  solely with the respective institutions.
                </span>
              </div>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <Card className="p-6">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-forest" aria-hidden="true" />
                <h2 className="font-heading text-lg font-semibold text-navy">
                  Verified Institutions
                </h2>
              </div>

              {course.linkedInstitutions.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {course.linkedInstitutions.map((inst) => (
                    <li
                      key={inst.slug}
                      className="rounded-xl border border-line bg-cream/40 p-3.5"
                    >
                      <Link
                        href={`/universities/${inst.slug}`}
                        className="text-sm font-semibold text-navy hover:text-forest"
                      >
                        {inst.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted">
                        {inst.city}, {inst.state}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-line bg-cream/50 p-4 text-xs leading-relaxed text-muted">
                  No verified institutions are currently listed for this programme.
                  Institutions appear here only after manual verification and
                  publishing in our directory.
                </div>
              )}

              <Link
                href="/universities"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-forest-dark"
              >
                Visit Universities Directory
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}

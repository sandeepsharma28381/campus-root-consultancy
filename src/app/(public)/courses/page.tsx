import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COURSE_CATEGORIES } from "@/lib/content";
import { getPublicCourses } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge, Card } from "@/components/ui/Primitives";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Courses & Programmes",
  description:
    "Explore UG (BA, BBA, BCA, B.Com, B.Sc, B.Tech, B.Ed), PG (MA, MBA, MCA, M.Com, M.Sc, M.Tech), Diploma, Professional, and Online & Distance Learning programmes.",
};

export default async function CoursesPage() {
  const courses = await getPublicCourses();

  return (
    <div>
      <PageHeader
        eyebrow="Courses & Programmes"
        title="Explore academic pathways across study levels"
        description="Browse core undergraduate, postgraduate, diploma, professional, and online or distance-learning options. Duration, eligibility, and fees are marked unverified until confirmed with an official institution."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Courses & Programmes" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {COURSE_CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-forest hover:text-forest"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {COURSE_CATEGORIES.map((category) => {
          const items = courses.filter((c) => c.categorySlug === category.slug);
          if (items.length === 0) return null;

          return (
            <section
              key={category.slug}
              id={category.slug}
              className="scroll-mt-24"
            >
              <div className="border-b border-line pb-4">
                <h2 className="font-heading text-2xl font-semibold text-navy">
                  {category.name}
                </h2>
                <p className="mt-1 text-sm text-muted">{category.description}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((course) => (
                  <Card key={course.slug} className="flex flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {course.shortCode ? (
                          <Badge tone="navy">{course.shortCode}</Badge>
                        ) : null}
                        <Badge tone={course.isVerified ? "forest" : "warning"}>
                          {course.isVerified ? "Verified" : "Overview Shell"}
                        </Badge>
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                        {course.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {course.overview}
                      </p>
                      <dl className="mt-4 space-y-1.5 text-xs text-muted">
                        <div className="flex justify-between gap-2">
                          <dt className="font-semibold text-navy/80">Duration:</dt>
                          <dd className="text-right">{course.duration}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="font-semibold text-navy/80">Study mode:</dt>
                          <dd className="text-right">
                            {course.studyModes.join(", ") || "Confirm with institution"}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <Link
                      href={`/courses/${course.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-forest hover:text-forest-dark"
                    >
                      View course details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <EnquiryCtaBanner
        title="Need help comparing courses?"
        description="Tell us your current qualification and interests, and our team will guide you through suitable academic pathways."
      />
    </div>
  );
}

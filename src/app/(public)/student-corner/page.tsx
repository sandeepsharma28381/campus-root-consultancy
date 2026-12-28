import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Bell, Award, HelpCircle } from "lucide-react";
import { getPublishedFaqs, getPublishedPosts } from "@/lib/data";
import { formatDateIN } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge, Card } from "@/components/ui/Primitives";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Student Corner — Updates, Scholarships, FAQs & Guides",
  description:
    "Verified education updates, scholarship information, frequently asked questions, and guidance articles from Campus Root Consultancy.",
};

export default async function StudentCornerPage() {
  const [posts, faqs] = await Promise.all([
    getPublishedPosts(),
    getPublishedFaqs(),
  ]);

  const blogs = posts.filter((p) => p.content_type === "blog");
  const updates = posts.filter((p) => p.content_type === "update");
  const scholarships = posts.filter((p) => p.content_type === "scholarship");

  return (
    <div>
      <PageHeader
        eyebrow="Student Corner"
        title="Guides, updates, scholarships, and FAQs"
        description="Articles and updates appear here only after review and publishing. Draft outlines remain internal until fact-checked and completed."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Student Corner" },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Updates & Scholarships */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section>
            <div className="mb-4 flex items-center gap-2.5">
              <Bell className="h-5 w-5 text-forest" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-semibold text-navy">
                Updates
              </h2>
            </div>
            {updates.length > 0 ? (
              <div className="space-y-4">
                {updates.map((item) => (
                  <Card key={item.id} className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="forest">Update</Badge>
                      {item.published_at ? (
                        <span className="text-xs text-muted">
                          {formatDateIN(item.published_at)}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                      <Link
                        href={`/student-corner/${item.slug}`}
                        className="hover:text-forest"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    {item.excerpt ? (
                      <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
                    ) : null}
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-dashed bg-cream/50 p-6 text-sm text-muted">
                No updates have been published yet. Verified admission notices will
                appear here once reviewed.
              </Card>
            )}
          </section>

          <section>
            <div className="mb-4 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-forest" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-semibold text-navy">
                Scholarships
              </h2>
            </div>
            {scholarships.length > 0 ? (
              <div className="space-y-4">
                {scholarships.map((item) => (
                  <Card key={item.id} className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="gold">Scholarship Info</Badge>
                      {item.published_at ? (
                        <span className="text-xs text-muted">
                          {formatDateIN(item.published_at)}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                      <Link
                        href={`/student-corner/${item.slug}`}
                        className="hover:text-forest"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    {item.excerpt ? (
                      <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
                    ) : null}
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-dashed bg-cream/50 p-6 text-sm text-muted">
                No scholarship guides are published yet. Always verify eligibility
                and deadlines on official government or institutional portals.
              </Card>
            )}
          </section>
        </div>

        {/* Blog / Guides */}
        <section>
          <div className="mb-4 flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Guides &amp; Articles
            </h2>
          </div>
          {blogs.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((post) => (
                <Card key={post.id} className="flex flex-col justify-between p-6">
                  <div>
                    <Badge tone="navy">Guide</Badge>
                    <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                      {post.title}
                    </h3>
                    {post.excerpt ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                    ) : null}
                  </div>
                  <Link
                    href={`/student-corner/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-forest hover:text-forest-dark"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed bg-cream/50 p-7 text-sm leading-relaxed text-muted">
              Our editorial guides are currently in draft review inside the Admin CMS
              and have not been published yet. In the meantime, feel free to ask any
              question directly via our enquiry form or WhatsApp.
            </Card>
          )}
        </section>

        {/* FAQs */}
        <section id="faqs" className="scroll-mt-24">
          <div className="mb-4 flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Frequently Asked Questions
            </h2>
          </div>
          {faqs.length > 0 ? (
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.id}
                  className="group card-subtle px-6 py-4 open:border-forest/40"
                >
                  <summary className="cursor-pointer list-none font-heading text-base font-semibold text-navy flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-forest transition-transform group-open:rotate-45 text-xl leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted border-t border-line pt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          ) : (
            <Card className="border-dashed bg-cream/50 p-6 text-sm text-muted">
              Verified FAQs will be published here from the Admin CMS shortly.
            </Card>
          )}
        </section>
      </div>

      <EnquiryCtaBanner />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug } from "@/lib/data";
import { formatDateIN } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt || undefined,
  };
}

export default async function StudentCornerArticlePage({
  params,
}: PostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = (post.body_md || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div>
      <PageHeader
        eyebrow={
          post.content_type === "scholarship"
            ? "Scholarship Information"
            : post.content_type === "update"
              ? "Student Update"
              : "Student Guide"
        }
        title={post.title}
        description={post.excerpt || undefined}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Student Corner", href: "/student-corner" },
          { label: post.title },
        ]}
      >
        <p className="text-xs font-medium text-muted">
          By {post.author_label}
          {post.published_at ? ` • Published ${formatDateIN(post.published_at)}` : ""}
        </p>
      </PageHeader>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="p-7 sm:p-10">
          {paragraphs.length > 0 ? (
            <div className="space-y-4 text-sm leading-relaxed text-ink sm:text-base">
              {paragraphs.map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Article content is being finalised.
            </p>
          )}
        </Card>
      </article>

      <EnquiryCtaBanner />
    </div>
  );
}

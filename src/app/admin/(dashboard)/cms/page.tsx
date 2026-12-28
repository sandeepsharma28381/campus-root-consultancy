import { requireAdminPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { CmsClient } from "@/components/admin/CmsClient";
import type { BlogPost, Course, CourseCategory, FaqItem, Institution } from "@/types/database";

export default async function AdminCmsPage() {
  const { profile } = await requireAdminPage();
  const supabase = await createSupabaseServerClient();

  const [catRes, courseRes, instRes, postRes, faqRes, settingsRes] = supabase
    ? await Promise.all([
        supabase.from("course_categories").select("*").order("display_order"),
        supabase.from("courses").select("*").order("display_order"),
        supabase.from("institutions").select("*").order("name"),
        supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
        supabase.from("faqs").select("*").order("display_order"),
        supabase.from("site_settings").select("*"),
      ])
    : [
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
      ];

  const settingsMap = new Map<string, Record<string, unknown>>();
  for (const row of settingsRes.data ?? []) {
    settingsMap.set(row.key, (row.value || {}) as Record<string, unknown>);
  }

  const aboutStory = settingsMap.get("about_story") || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Content Management (CMS)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Add, verify, publish, and unpublish courses, institutions, posts, FAQs,
          and site settings. Only verified and published records appear publicly.
        </p>
      </div>

      <CmsClient
        categories={(catRes.data as CourseCategory[]) ?? []}
        courses={(courseRes.data as Course[]) ?? []}
        institutions={(instRes.data as Institution[]) ?? []}
        posts={(postRes.data as BlogPost[]) ?? []}
        faqs={(faqRes.data as FaqItem[]) ?? []}
        refundPolicyEnabled={Boolean(settingsMap.get("refund_policy_enabled")?.enabled)}
        aboutStoryText={typeof aboutStory.text === "string" ? aboutStory.text : ""}
        aboutStoryPublished={Boolean(aboutStory.is_published)}
        teamSectionEnabled={Boolean(settingsMap.get("team_section_enabled")?.enabled)}
        officeHours={
          typeof settingsMap.get("office_hours")?.text === "string"
            ? (settingsMap.get("office_hours")?.text as string)
            : ""
        }
        adminId={profile.id}
      />
    </div>
  );
}

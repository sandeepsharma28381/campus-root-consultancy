import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface PublicSiteSettings {
  refundPolicyEnabled: boolean;
  teamSectionEnabled: boolean;
  aboutStory: {
    text: string;
    isPublished: boolean;
  };
  officeHours: string;
}

const DEFAULT_SETTINGS: PublicSiteSettings = {
  refundPolicyEnabled: false,
  teamSectionEnabled: false,
  aboutStory: { text: "", isPublished: false },
  officeHours: "",
};

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return DEFAULT_SETTINGS;

    const { data, error } = await supabase
      .from("site_settings")
      .select("key, value")
      .eq("is_public", true);

    if (error || !data) return DEFAULT_SETTINGS;

    const map = new Map<string, Record<string, unknown>>();
    for (const row of data) {
      if (row && typeof row.key === "string" && row.value && typeof row.value === "object") {
        map.set(row.key, row.value as Record<string, unknown>);
      }
    }

    const refund = map.get("refund_policy_enabled");
    const team = map.get("team_section_enabled");
    const story = map.get("about_story");
    const hours = map.get("office_hours");

    return {
      refundPolicyEnabled: Boolean(refund?.enabled),
      teamSectionEnabled: Boolean(team?.enabled),
      aboutStory: {
        text: typeof story?.text === "string" ? story.text.trim() : "",
        isPublished: Boolean(story?.is_published),
      },
      officeHours: typeof hours?.text === "string" ? hours.text.trim() : "",
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

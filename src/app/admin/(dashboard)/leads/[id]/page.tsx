import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Primitives";
import { LeadDetailClient } from "@/components/admin/LeadDetailClient";
import type {
  Admission,
  FollowUp,
  Lead,
  LeadActivity,
  Profile,
} from "@/types/database";

export default async function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { profile } = await requireStaffPage();
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) notFound();

  const { data: leadRow } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  // RLS automatically hides another counsellor's lead and returns null -> 404.
  if (!leadRow) notFound();

  const [activitiesRes, followUpsRes, admissionsRes, staffRes] =
    await Promise.all([
      supabase
        .from("lead_activities")
        .select("*")
        .eq("lead_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("follow_ups")
        .select("*")
        .eq("lead_id", id)
        .order("scheduled_for", { ascending: true }),
      supabase
        .from("admissions")
        .select("*")
        .eq("lead_id", id)
        .order("created_at", { ascending: false }),
      profile.role === "admin"
        ? supabase
            .from("profiles")
            .select("id, full_name, role")
            .eq("is_active", true)
            .order("full_name")
        : Promise.resolve({ data: [] }),
    ]);

  const lead = leadRow as Lead;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link
            href="/admin/leads"
            className="text-xs font-semibold text-forest hover:underline"
          >
            ← Back to Leads
          </Link>
          <h1 className="mt-1 font-heading text-2xl font-bold text-navy sm:text-3xl">
            {lead.student_name}
          </h1>
          <p className="text-xs text-muted">{lead.reference_code}</p>
        </div>
        <Badge tone={lead.status === "admitted" ? "forest" : "navy"}>
          {lead.status.replace("_", " ")}
        </Badge>
      </div>

      <LeadDetailClient
        lead={lead}
        activities={(activitiesRes.data as LeadActivity[]) ?? []}
        followUps={(followUpsRes.data as FollowUp[]) ?? []}
        admissions={(admissionsRes.data as Admission[]) ?? []}
        staffList={
          (staffRes.data as Array<Pick<Profile, "id" | "full_name" | "role">>) ??
          []
        }
        currentProfile={profile}
      />
    </div>
  );
}

import Link from "next/link";
import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import { FollowUpCompleteButton } from "@/components/admin/FollowUpCompleteButton";

export default async function AdminFollowUpsPage() {
  const { profile } = await requireStaffPage();
  const supabase = await createSupabaseServerClient();

  let items: Array<{
    id: string;
    lead_id: string;
    scheduled_for: string;
    remarks: string | null;
    completed_at: string | null;
    leads: { student_name: string; mobile: string; reference_code: string } | null;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("follow_ups")
      .select("id, lead_id, scheduled_for, remarks, completed_at, leads(student_name, mobile, reference_code)")
      .is("completed_at", null)
      .order("scheduled_for", { ascending: true });

    items = (data ?? []).map((row) => {
      const rawLead = (row as { leads?: unknown }).leads;
      const leadObj = Array.isArray(rawLead) ? rawLead[0] : rawLead;
      return {
        ...row,
        leads: (leadObj as { student_name: string; mobile: string; reference_code: string }) ?? null,
      };
    });
  }

  const now = Date.now();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Follow-ups
        </h1>
        <p className="mt-1 text-sm text-muted">
          Open follow-ups ordered by due date.
        </p>
      </div>

      <Card className="p-0 overflow-hidden">
        {items.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-muted">
            No open follow-ups scheduled.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((item) => {
              const isOverdue = new Date(item.scheduled_for).getTime() < now;
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/leads/${item.lead_id}`}
                        className="font-semibold text-navy hover:text-forest"
                      >
                        {item.leads?.student_name || "Lead"}
                      </Link>
                      <Badge tone={isOverdue ? "warning" : "forest"}>
                        {isOverdue ? "Overdue" : "Upcoming"} •{" "}
                        {formatDateIN(item.scheduled_for)}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {item.leads?.reference_code} • {item.leads?.mobile}
                      {item.remarks ? ` — ${item.remarks}` : ""}
                    </p>
                  </div>
                  <FollowUpCompleteButton
                    followUpId={item.id}
                    leadId={item.lead_id}
                    actorId={profile.id}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}

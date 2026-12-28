import Link from "next/link";
import { Download } from "lucide-react";
import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { LEAD_STATUSES } from "@/lib/constants";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import { buttonStyles } from "@/components/ui/Button";
import type { Lead } from "@/types/database";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    minor?: string;
    email?: string;
  }>;
}) {
  const { profile } = await requireStaffPage();
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();

  let leads: Lead[] = [];
  if (supabase) {
    let query = supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (params.status) query = query.eq("status", params.status);
    if (params.minor === "pending") {
      query = query.eq("is_minor", true).eq("parental_consent_status", "pending_verification");
    }
    if (params.email === "failed") {
      query = query.eq("email_notification_status", "failed");
    }

    const { data } = await query;
    leads = (data as Lead[]) ?? [];

    if (params.q) {
      const needle = params.q.toLowerCase().trim();
      leads = leads.filter(
        (l) =>
          l.student_name.toLowerCase().includes(needle) ||
          l.mobile.includes(needle) ||
          l.email.toLowerCase().includes(needle) ||
          l.reference_code.toLowerCase().includes(needle) ||
          l.interested_course.toLowerCase().includes(needle)
      );
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Leads
          </h1>
          <p className="mt-1 text-sm text-muted">
            {leads.length} lead(s) shown
            {profile.role === "counsellor" ? " (assigned to you only)" : ""}.
          </p>
        </div>
        {profile.role === "admin" ? (
          <a
            href="/api/admin/leads/export"
            className={buttonStyles({ variant: "gold", size: "sm" })}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </a>
        ) : null}
      </div>

      {/* Filters */}
      <form className="card-subtle grid grid-cols-1 gap-3 p-4 sm:grid-cols-12">
        <input
          type="search"
          name="q"
          defaultValue={params.q || ""}
          placeholder="Search name, phone, email, course, or reference..."
          className="rounded-xl border border-line bg-white px-3.5 py-2 text-sm text-navy sm:col-span-6"
        />
        <select
          name="status"
          defaultValue={params.status || ""}
          className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy sm:col-span-4"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className={buttonStyles({ variant: "primary", size: "sm", className: "sm:col-span-2" })}
        >
          Filter
        </button>
      </form>

      {/* Table */}
      <Card className="p-0 overflow-hidden">
        {leads.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-muted">
            No matching leads found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Course / Mode</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Flags</th>
                  <th className="px-4 py-3 font-semibold">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-cream/40">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="font-semibold text-navy hover:text-forest"
                      >
                        {lead.student_name}
                      </Link>
                      <span className="block text-xs text-muted">
                        {lead.reference_code} • {lead.city}, {lead.state}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <span className="block font-medium text-navy">{lead.mobile}</span>
                      <span className="text-muted">{lead.email}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <span className="block font-semibold text-navy">
                        {lead.interested_course}
                      </span>
                      <span className="text-muted">{lead.preferred_study_mode}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge tone={lead.status === "admitted" ? "forest" : "neutral"}>
                        {lead.status.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 space-y-1">
                      {lead.is_minor &&
                      lead.parental_consent_status === "pending_verification" ? (
                        <Badge tone="warning">Consent Pending</Badge>
                      ) : null}
                      {lead.email_notification_status === "failed" ? (
                        <Badge tone="navy">Email Failed</Badge>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      {formatDateIN(lead.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

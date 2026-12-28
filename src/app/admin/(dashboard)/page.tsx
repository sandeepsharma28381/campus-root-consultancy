import Link from "next/link";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Inbox,
  ShieldAlert,
} from "lucide-react";
import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import type { Lead } from "@/types/database";

export default async function AdminOverviewPage() {
  const { profile } = await requireStaffPage();
  const supabase = await createSupabaseServerClient();

  let leads: Lead[] = [];
  let followUpsDue = 0;
  let applicationsCount = 0;

  if (supabase) {
    const { data: leadRows } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    leads = (leadRows as Lead[]) ?? [];

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    const { count: fuCount } = await supabase
      .from("follow_ups")
      .select("*", { count: "exact", head: true })
      .is("completed_at", null)
      .lte("scheduled_for", endOfToday.toISOString());
    followUpsDue = fuCount ?? 0;

    const { count: admCount } = await supabase
      .from("admissions")
      .select("*", { count: "exact", head: true });
    applicationsCount = admCount ?? 0;
  }

  const admittedCount = leads.filter((l) => l.status === "admitted").length;
  const minorPending = leads.filter(
    (l) => l.is_minor && l.parental_consent_status === "pending_verification"
  ).length;
  const failedEmails = leads.filter(
    (l) => l.email_notification_status === "failed"
  ).length;

  const stats = [
    { label: "Total Enquiries", value: leads.length, icon: Inbox, href: "/admin/leads" },
    { label: "Follow-ups Due", value: followUpsDue, icon: CalendarClock, href: "/admin/follow-ups" },
    { label: "Applications", value: applicationsCount, icon: GraduationCap, href: "/admin/admissions" },
    { label: "Admitted", value: admittedCount, icon: CheckCircle2, href: "/admin/leads?status=admitted" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted">
          {profile.role === "admin"
            ? "Full consultancy overview across enquiries, follow-ups, and admissions."
            : "Showing only leads and records assigned to you (enforced by Row Level Security)."}
        </p>
      </div>

      {/* Actionable alerts */}
      {minorPending > 0 || (profile.role === "admin" && failedEmails > 0) ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {minorPending > 0 ? (
            <Link
              href="/admin/leads?minor=pending"
              className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-gold-soft p-4 text-sm text-navy"
            >
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                <strong>{minorPending}</strong> under-18 enquiry(ies) flagged{" "}
                <em>&ldquo;Parental consent to be verified&rdquo;</em>.
              </span>
            </Link>
          ) : null}
          {profile.role === "admin" && failedEmails > 0 ? (
            <Link
              href="/admin/leads?email=failed"
              className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                <strong>{failedEmails}</strong> lead(s) saved safely, but email
                notification failed. Review and retry.
              </span>
            </Link>
          ) : null}
        </div>
      ) : null}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href} className="card-subtle p-5 transition-colors hover:border-forest">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-forest" aria-hidden="true" />
              </div>
              <p className="mt-3 font-heading text-3xl font-bold text-navy">
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recent Enquiries */}
      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-heading text-lg font-semibold text-navy">
            Recent Enquiries
          </h2>
          <Link href="/admin/leads" className="text-xs font-semibold text-forest hover:underline">
            View all →
          </Link>
        </div>
        {leads.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-muted">
            No enquiries visible yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase text-muted">
                <tr>
                  <th className="px-6 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.slice(0, 8).map((lead) => (
                  <tr key={lead.id} className="hover:bg-cream/40">
                    <td className="px-6 py-3.5">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="font-semibold text-navy hover:text-forest"
                      >
                        {lead.student_name}
                      </Link>
                      <span className="block text-xs text-muted">
                        {lead.reference_code}
                        {lead.is_minor &&
                        lead.parental_consent_status === "pending_verification"
                          ? " • Parental consent to be verified"
                          : ""}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-navy">{lead.interested_course}</td>
                    <td className="px-4 py-3.5">
                      <Badge tone={lead.status === "admitted" ? "forest" : "neutral"}>
                        {lead.status.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-muted">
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

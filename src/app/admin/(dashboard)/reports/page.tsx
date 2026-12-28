import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Primitives";
import type { Lead } from "@/types/database";

function summarizeByRange(leads: Lead[], days: number) {
  const cutoff = Date.now() - days * 86400 * 1000;
  const filtered = leads.filter((l) => new Date(l.created_at).getTime() >= cutoff);
  const admitted = filtered.filter((l) => l.status === "admitted").length;
  const applications = filtered.filter((l) => l.status === "application").length;
  const conversionRate =
    filtered.length > 0 ? Math.round((admitted / filtered.length) * 100) : 0;
  return { total: filtered.length, applications, admitted, conversionRate };
}

export default async function AdminReportsPage() {
  const { profile } = await requireStaffPage();
  const supabase = await createSupabaseServerClient();

  let leads: Lead[] = [];
  if (supabase) {
    const { data } = await supabase.from("leads").select("*");
    leads = (data as Lead[]) ?? [];
  }

  const daily = summarizeByRange(leads, 1);
  const weekly = summarizeByRange(leads, 7);
  const monthly = summarizeByRange(leads, 30);

  const byCourse = new Map<string, number>();
  for (const lead of leads) {
    byCourse.set(
      lead.interested_course,
      (byCourse.get(lead.interested_course) ?? 0) + 1
    );
  }
  const sortedCourses = [...byCourse.entries()].sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Reports
        </h1>
        <p className="mt-1 text-sm text-muted">
          Daily, weekly, and monthly enquiry and conversion summaries
          {profile.role === "counsellor" ? " (your assigned leads only)" : ""}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          { label: "Last 24 Hours (Daily)", data: daily },
          { label: "Last 7 Days (Weekly)", data: weekly },
          { label: "Last 30 Days (Monthly)", data: monthly },
        ].map((bucket) => (
          <Card key={bucket.label} className="p-6 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">
              {bucket.label}
            </h2>
            <p className="font-heading text-3xl font-bold text-navy">
              {bucket.data.total}
            </p>
            <p className="text-xs text-muted">enquiries received</p>
            <dl className="grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs">
              <div>
                <dt className="text-muted">Application</dt>
                <dd className="font-semibold text-navy">{bucket.data.applications}</dd>
              </div>
              <div>
                <dt className="text-muted">Admitted</dt>
                <dd className="font-semibold text-navy">{bucket.data.admitted}</dd>
              </div>
              <div>
                <dt className="text-muted">Conv. Rate</dt>
                <dd className="font-semibold text-navy">{bucket.data.conversionRate}%</dd>
              </div>
            </dl>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="font-heading text-lg font-semibold text-navy">
          Enquiries by Course
        </h2>
        {sortedCourses.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No enquiry data yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {sortedCourses.map(([course, count]) => (
              <li key={course} className="flex items-center justify-between py-2.5">
                <span className="font-medium text-navy">{course}</span>
                <span className="font-semibold text-forest">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

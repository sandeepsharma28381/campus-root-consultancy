import Link from "next/link";
import { requireStaffPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";

export default async function AdminAdmissionsPage() {
  await requireStaffPage();
  const supabase = await createSupabaseServerClient();

  let records: Array<{
    id: string;
    lead_id: string;
    institution_name_text: string;
    course_name: string;
    application_stage: string;
    pending_documents: string[];
    outcome: string | null;
    updated_at: string;
    leads: { student_name: string; reference_code: string } | null;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("admissions")
      .select("id, lead_id, institution_name_text, course_name, application_stage, pending_documents, outcome, updated_at, leads(student_name, reference_code)")
      .order("updated_at", { ascending: false });

    records = (data ?? []).map((row) => {
      const rawLead = (row as { leads?: unknown }).leads;
      const leadObj = Array.isArray(rawLead) ? rawLead[0] : rawLead;
      return {
        ...row,
        pending_documents: Array.isArray(row.pending_documents)
          ? (row.pending_documents as string[])
          : [],
        leads: (leadObj as { student_name: string; reference_code: string }) ?? null,
      };
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Admissions
        </h1>
        <p className="mt-1 text-sm text-muted">
          Track application stages, pending documents, and final outcomes.
        </p>
      </div>

      <Card className="p-0 overflow-hidden">
        {records.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-muted">
            No admission application records yet. Add them from a lead&apos;s detail page.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Institution &amp; Course</th>
                  <th className="px-4 py-3 font-semibold">Stage</th>
                  <th className="px-4 py-3 font-semibold">Pending Docs</th>
                  <th className="px-4 py-3 font-semibold">Outcome</th>
                  <th className="px-4 py-3 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {records.map((rec) => (
                  <tr key={rec.id} className="hover:bg-cream/40">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/admin/leads/${rec.lead_id}`}
                        className="font-semibold text-navy hover:text-forest"
                      >
                        {rec.leads?.student_name || "Lead"}
                      </Link>
                      <span className="block text-xs text-muted">
                        {rec.leads?.reference_code}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <span className="block font-semibold text-navy">
                        {rec.course_name}
                      </span>
                      <span className="text-muted">{rec.institution_name_text}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge tone="forest">{rec.application_stage.replace("_", " ")}</Badge>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      {rec.pending_documents.length > 0
                        ? rec.pending_documents.join(", ")
                        : "None"}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-navy">
                      {rec.outcome || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      {formatDateIN(rec.updated_at)}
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

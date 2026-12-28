import { NextResponse } from "next/server";
import { getCurrentStaff } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildCsv } from "@/lib/csv";
import type { Lead } from "@/types/database";

/**
 * Admin-only CSV export of leads. Counsellors receive HTTP 403.
 */
export async function GET() {
  const staff = await getCurrentStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (staff.profile.role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden — Admin access required for exports." },
      { status: 403 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return NextResponse.json(
      { error: "Failed to load leads for export." },
      { status: 500 }
    );
  }

  const leads = data as Lead[];
  const headers = [
    "Reference",
    "Created At",
    "Status",
    "Request Type",
    "Student Name",
    "Mobile",
    "Email",
    "State",
    "City",
    "Qualification",
    "Interested Course",
    "Study Mode",
    "Preferred Institution",
    "Is Minor",
    "Parental Consent Status",
    "Guardian Name",
    "Guardian Mobile",
    "Source Page",
    "Email Status",
    "Next Follow-up",
    "Message",
  ];

  const rows = leads.map((l) => [
    l.reference_code,
    l.created_at,
    l.status,
    l.request_type,
    l.student_name,
    l.mobile,
    l.email,
    l.state,
    l.city,
    l.current_qualification,
    l.interested_course,
    l.preferred_study_mode,
    l.preferred_institution ?? "",
    l.is_minor ? "Yes" : "No",
    l.parental_consent_status,
    l.guardian_name ?? "",
    l.guardian_mobile ?? "",
    l.source_page,
    l.email_notification_status,
    l.next_follow_up_at ?? "",
    l.message ?? "",
  ]);

  const csv = buildCsv(headers, rows);
  const stamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="campus-root-leads-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

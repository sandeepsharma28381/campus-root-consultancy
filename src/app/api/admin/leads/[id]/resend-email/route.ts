import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/constants";
import { getCurrentStaff } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sendTransactionalEmail } from "@/lib/email/provider";
import { buildNewEnquiryEmail } from "@/lib/email/templates";
import type { Lead } from "@/types/database";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const staff = await getCurrentStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (staff.profile.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const { id } = await context.params;
  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  if (!supabase || !admin) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data: leadRow, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !leadRow) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  const lead = leadRow as Lead;
  const recipient = process.env.ENQUIRY_NOTIFICATION_TO || BUSINESS.email;
  const content = buildNewEnquiryEmail(lead);
  const result = await sendTransactionalEmail({
    to: recipient,
    subject: content.subject,
    html: content.html,
    text: content.text,
    replyTo: lead.email,
  });

  await admin
    .from("leads")
    .update({
      email_notification_status: result.ok ? "sent" : "failed",
      email_notification_error: result.ok ? null : result.error || "Unknown error",
      email_sent_at: result.ok ? new Date().toISOString() : null,
    })
    .eq("id", lead.id);

  await admin.from("lead_activities").insert({
    lead_id: lead.id,
    actor_id: staff.userId,
    activity_type: "email_status",
    summary: result.ok
      ? `Notification retried and emailed to ${recipient}`
      : `Email retry failed: ${result.error}`,
    details: { ok: result.ok, retry: true },
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error || "Email resend failed." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

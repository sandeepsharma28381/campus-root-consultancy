"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MailWarning, CheckCircle2, ShieldAlert } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { APPLICATION_STAGES, LEAD_STATUSES } from "@/lib/constants";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import type {
  Admission,
  FollowUp,
  Lead,
  LeadActivity,
  Profile,
} from "@/types/database";

interface LeadDetailClientProps {
  lead: Lead;
  activities: LeadActivity[];
  followUps: FollowUp[];
  admissions: Admission[];
  staffList: Array<Pick<Profile, "id" | "full_name" | "role">>;
  currentProfile: Profile;
}

export function LeadDetailClient({
  lead,
  activities,
  followUps,
  admissions,
  staffList,
  currentProfile,
}: LeadDetailClientProps) {
  const router = useRouter();
  const isAdmin = currentProfile.role === "admin";

  const [status, setStatus] = React.useState(lead.status);
  const [assignedTo, setAssignedTo] = React.useState(lead.assigned_to || "");
  const [note, setNote] = React.useState("");
  const [followUpAt, setFollowUpAt] = React.useState("");
  const [followUpRemarks, setFollowUpRemarks] = React.useState("");
  const [admInst, setAdmInst] = React.useState("");
  const [admCourse, setAdmCourse] = React.useState(lead.interested_course);
  const [admStage, setAdmStage] = React.useState("preparing");
  const [admDocs, setAdmDocs] = React.useState("");
  const [admOutcome, setAdmOutcome] = React.useState("");
  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const runAction = async (fn: () => Promise<string>) => {
    setBusy(true);
    setFeedback(null);
    try {
      const msg = await fn();
      setFeedback(msg);
      router.refresh();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setBusy(false);
    }
  };

  const updateStatus = () =>
    runAction(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase
        .from("leads")
        .update({ status })
        .eq("id", lead.id);
      if (error) throw new Error(error.message);
      await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "status_change",
        summary: `Status updated from ${lead.status} to ${status}`,
      });
      return "Lead status updated.";
    });

  const updateAssignment = () =>
    runAction(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const nextAssignee = assignedTo || null;
      const { error } = await supabase
        .from("leads")
        .update({ assigned_to: nextAssignee })
        .eq("id", lead.id);
      if (error) throw new Error(error.message);
      const assigneeName =
        staffList.find((s) => s.id === nextAssignee)?.full_name || "Unassigned";
      await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "assignment",
        summary: `Assigned to ${assigneeName}`,
      });
      return `Assigned to ${assigneeName}.`;
    });

  const verifyParentalConsent = () =>
    runAction(async () => {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase
        .from("leads")
        .update({
          parental_consent_status: "verified",
          parental_consent_verified_by: currentProfile.id,
          parental_consent_verified_at: new Date().toISOString(),
        })
        .eq("id", lead.id);
      if (error) throw new Error(error.message);
      await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "consent_verification",
        summary: "Parental consent verified by staff",
      });
      return "Parental consent marked as verified.";
    });

  const addNote = () =>
    runAction(async () => {
      if (!note.trim()) throw new Error("Enter a note first.");
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const { error } = await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "note",
        summary: note.trim(),
      });
      if (error) throw new Error(error.message);
      setNote("");
      return "Note saved.";
    });

  const addFollowUp = () =>
    runAction(async () => {
      if (!followUpAt) throw new Error("Select a follow-up date and time.");
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const iso = new Date(followUpAt).toISOString();
      const { error } = await supabase.from("follow_ups").insert({
        lead_id: lead.id,
        created_by: currentProfile.id,
        assigned_to: lead.assigned_to || currentProfile.id,
        scheduled_for: iso,
        remarks: followUpRemarks.trim() || null,
      });
      if (error) throw new Error(error.message);
      await supabase
        .from("leads")
        .update({ next_follow_up_at: iso, status: "follow_up" })
        .eq("id", lead.id);
      await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "follow_up",
        summary: `Follow-up scheduled for ${formatDateIN(iso)}${
          followUpRemarks.trim() ? `: ${followUpRemarks.trim()}` : ""
        }`,
      });
      setFollowUpAt("");
      setFollowUpRemarks("");
      return "Follow-up scheduled.";
    });

  const addAdmission = () =>
    runAction(async () => {
      if (!admInst.trim() || !admCourse.trim()) {
        throw new Error("Institution and course names are required.");
      }
      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Database not configured.");
      const docs = admDocs
        .split(",")
        .map((d) => d.trim())
        .filter(Boolean);
      const { error } = await supabase.from("admissions").insert({
        lead_id: lead.id,
        institution_name_text: admInst.trim(),
        course_name: admCourse.trim(),
        application_stage: admStage,
        pending_documents: docs,
        outcome: admOutcome.trim() || null,
        updated_by: currentProfile.id,
      });
      if (error) throw new Error(error.message);
      await supabase.from("lead_activities").insert({
        lead_id: lead.id,
        actor_id: currentProfile.id,
        activity_type: "admission_update",
        summary: `Application record added: ${admCourse.trim()} at ${admInst.trim()} (${admStage})`,
      });
      setAdmInst("");
      setAdmDocs("");
      setAdmOutcome("");
      return "Admission record added.";
    });

  const resendEmail = () =>
    runAction(async () => {
      const res = await fetch(`/api/admin/leads/${lead.id}/resend-email`, {
        method: "POST",
      });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(body?.error || "Email resend failed.");
      return "Notification email sent successfully.";
    });

  return (
    <div className="space-y-6">
      {feedback ? (
        <div role="status" className="rounded-xl border border-forest/30 bg-forest-soft px-4 py-3 text-sm font-medium text-forest">
          {feedback}
        </div>
      ) : null}

      {/* Parental consent warning */}
      {lead.is_minor && lead.parental_consent_status === "pending_verification" ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-gold/60 bg-gold-soft p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 text-sm text-navy">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <strong>Parental consent to be verified</strong>
              <p className="mt-0.5 text-xs">
                Guardian: {lead.guardian_name} ({lead.guardian_mobile}) — consent
                checkbox recorded {formatDateIN(lead.guardian_consent_at)}.
              </p>
            </div>
          </div>
          <Button size="sm" variant="navy" onClick={verifyParentalConsent} disabled={busy}>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Mark Verified
          </Button>
        </div>
      ) : null}

      {/* Email notification failure banner */}
      {isAdmin && lead.email_notification_status === "failed" ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-red-900">
            <MailWarning className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <strong>Email notification failed (lead safely saved):</strong>{" "}
              {lead.email_notification_error}
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={resendEmail} disabled={busy}>
            Retry Email
          </Button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left main column */}
        <div className="space-y-6 lg:col-span-8">
          <Card className="p-6">
            <h2 className="font-heading text-lg font-semibold text-navy">
              Student Profile
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase text-muted">Mobile</dt>
                <dd className="mt-0.5 font-semibold text-navy">{lead.mobile}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Email</dt>
                <dd className="mt-0.5 break-words [overflow-wrap:anywhere] font-semibold text-navy">
                  {lead.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Location</dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {lead.city}, {lead.state}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Qualification</dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {lead.current_qualification}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Interested Course</dt>
                <dd className="mt-0.5 font-semibold text-navy">
                  {lead.interested_course}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Study Mode</dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {lead.preferred_study_mode}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Preferred Institution</dt>
                <dd className="mt-0.5 text-navy">
                  {lead.preferred_institution || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted">Source / Type</dt>
                <dd className="mt-0.5 text-navy">
                  {lead.source_page} • {lead.request_type}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase text-muted">Message</dt>
                <dd className="mt-1 rounded-xl bg-cream/70 p-3 text-navy">
                  {lead.message || "No additional message."}
                </dd>
              </div>
              <div className="sm:col-span-2 text-xs text-muted">
                Privacy consent recorded: {formatDateIN(lead.privacy_consent_at)} (
                {lead.privacy_policy_version})
              </div>
            </dl>
          </Card>

          {/* Admissions */}
          <Card className="p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-navy">
              Admissions &amp; Applications
            </h2>
            {admissions.length > 0 ? (
              <div className="space-y-3">
                {admissions.map((adm) => (
                  <div key={adm.id} className="rounded-xl border border-line bg-cream/40 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-navy">
                        {adm.course_name} — {adm.institution_name_text}
                      </strong>
                      <Badge tone="forest">{adm.application_stage.replace("_", " ")}</Badge>
                    </div>
                    {Array.isArray(adm.pending_documents) &&
                    adm.pending_documents.length > 0 ? (
                      <p className="mt-1.5 text-xs text-muted">
                        Pending documents: {adm.pending_documents.join(", ")}
                      </p>
                    ) : null}
                    {adm.outcome ? (
                      <p className="mt-1 text-xs text-navy">Outcome: {adm.outcome}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">No application records yet.</p>
            )}

            <div className="grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Institution name"
                value={admInst}
                onChange={(e) => setAdmInst(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <input
                type="text"
                placeholder="Course name"
                value={admCourse}
                onChange={(e) => setAdmCourse(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <select
                value={admStage}
                onChange={(e) => setAdmStage(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              >
                {APPLICATION_STAGES.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Pending docs (comma separated)"
                value={admDocs}
                onChange={(e) => setAdmDocs(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              />
              <input
                type="text"
                placeholder="Outcome (optional)"
                value={admOutcome}
                onChange={(e) => setAdmOutcome(e.target.value)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <Button size="sm" variant="primary" onClick={addAdmission} disabled={busy}>
                  Add Application Record
                </Button>
              </div>
            </div>
          </Card>

          {/* Activity History */}
          <Card className="p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-navy">
              Activity History
            </h2>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                placeholder="Add an internal note or call summary..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="flex-1 rounded-xl border border-line bg-white px-3.5 py-2 text-sm text-navy"
              />
              <Button size="sm" variant="outline" onClick={addNote} disabled={busy}>
                Add Note
              </Button>
            </div>
            <ul className="space-y-3 border-t border-line pt-4">
              {activities.length === 0 ? (
                <li className="text-sm text-muted">No activity recorded yet.</li>
              ) : (
                activities.map((act) => (
                  <li key={act.id} className="rounded-xl bg-cream/50 px-4 py-3 text-sm">
                    <p className="text-navy">{act.summary}</p>
                    <p className="mt-1 text-xs text-muted">
                      {act.activity_type.replace("_", " ")} •{" "}
                      {formatDateIN(act.created_at)}
                    </p>
                  </li>
                ))
              )}
            </ul>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="p-6 space-y-3">
            <h2 className="font-heading text-base font-semibold text-navy">
              Pipeline Status
            </h2>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Lead["status"])}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            >
              {LEAD_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <Button size="sm" variant="primary" className="w-full" onClick={updateStatus} disabled={busy}>
              Save Status
            </Button>
          </Card>

          {isAdmin ? (
            <Card className="p-6 space-y-3">
              <h2 className="font-heading text-base font-semibold text-navy">
                Assign Counsellor
              </h2>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
              >
                <option value="">Unassigned</option>
                {staffList.map((staff) => (
                  <option key={staff.id} value={staff.id}>
                    {staff.full_name} ({staff.role})
                  </option>
                ))}
              </select>
              <Button size="sm" variant="gold" className="w-full" onClick={updateAssignment} disabled={busy}>
                Save Assignment
              </Button>
            </Card>
          ) : null}

          <Card className="p-6 space-y-3">
            <h2 className="font-heading text-base font-semibold text-navy">
              Schedule Follow-up
            </h2>
            <input
              type="datetime-local"
              value={followUpAt}
              onChange={(e) => setFollowUpAt(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
            <textarea
              rows={2}
              placeholder="Remarks..."
              value={followUpRemarks}
              onChange={(e) => setFollowUpRemarks(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
            <Button size="sm" variant="outline" className="w-full" onClick={addFollowUp} disabled={busy}>
              Add Follow-up
            </Button>
            {followUps.length > 0 ? (
              <div className="border-t border-line pt-3 space-y-2">
                {followUps.map((fu) => (
                  <div key={fu.id} className="text-xs text-muted">
                    <strong className="text-navy">
                      {formatDateIN(fu.scheduled_for)}
                    </strong>{" "}
                    {fu.completed_at ? "(Completed)" : "(Open)"}
                    {fu.remarks ? ` — ${fu.remarks}` : ""}
                  </div>
                ))}
              </div>
            ) : null}
          </Card>
        </div>
      </div>
    </div>
  );
}

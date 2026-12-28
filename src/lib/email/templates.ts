import type { Lead } from "@/types/database";

function escapeHtml(value: string | null | undefined): string {
  if (!value) return "—";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildNewEnquiryEmail(lead: Lead) {
  const subject = `[Campus Root] New ${lead.request_type} — ${lead.interested_course} (${lead.reference_code})`;

  const lines = [
    `Reference: ${lead.reference_code}`,
    `Student Name: ${lead.student_name}`,
    `Mobile: ${lead.mobile}`,
    `Email: ${lead.email}`,
    `Location: ${lead.city}, ${lead.state}`,
    `Current Qualification: ${lead.current_qualification}`,
    `Interested Course: ${lead.interested_course}`,
    `Preferred Study Mode: ${lead.preferred_study_mode}`,
    `Preferred Institution: ${lead.preferred_institution || "—"}`,
    `Request Type: ${lead.request_type}`,
    lead.preferred_contact_window
      ? `Preferred Window: ${lead.preferred_contact_window}`
      : null,
    `Message: ${lead.message || "—"}`,
    `Under 18: ${lead.is_minor ? "YES — Parental consent to be verified" : "No"}`,
    lead.is_minor
      ? `Guardian: ${lead.guardian_name || "—"} (${lead.guardian_mobile || "—"})`
      : null,
    `Source Page: ${lead.source_page}`,
    `Privacy Consent Timestamp: ${lead.privacy_consent_at}`,
  ].filter(Boolean) as string[];

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0A2940; line-height: 1.5; max-width: 640px;">
      <h2 style="color: #12613F; margin-bottom: 8px;">New Student Enquiry</h2>
      <p style="margin-top: 0; font-size: 13px; color: #475569;">Reference ID: <strong>${escapeHtml(lead.reference_code)}</strong></p>
      ${
        lead.is_minor
          ? `<div style="background:#F7F1E0;border:1px solid #C6A34A;padding:10px 14px;border-radius:8px;margin-bottom:14px;font-size:13px;">
               <strong>Parental consent to be verified:</strong> Student indicated they are under 18. Verify guardian consent before proceeding.
             </div>`
          : ""
      }
      <table style="width:100%; border-collapse: collapse; font-size: 14px;">
        ${[
          ["Student Name", lead.student_name],
          ["Mobile", lead.mobile],
          ["Email", lead.email],
          ["Location", `${lead.city}, ${lead.state}`],
          ["Qualification", lead.current_qualification],
          ["Interested Course", lead.interested_course],
          ["Study Mode", lead.preferred_study_mode],
          ["Preferred Institution", lead.preferred_institution || "—"],
          ["Request Type", lead.request_type],
          ...(lead.preferred_contact_window
            ? [["Preferred Window", lead.preferred_contact_window]]
            : []),
          ["Message", lead.message || "—"],
          ...(lead.is_minor
            ? [
                ["Guardian Name", lead.guardian_name || "—"],
                ["Guardian Mobile", lead.guardian_mobile || "—"],
              ]
            : []),
          ["Source Page", lead.source_page],
          ["Consent Recorded At", lead.privacy_consent_at],
        ]
          .map(
            ([label, value]) => `
            <tr>
              <td style="padding:8px 10px;border-bottom:1px solid #E4E0D5;font-weight:600;width:36%;">${escapeHtml(label)}</td>
              <td style="padding:8px 10px;border-bottom:1px solid #E4E0D5;">${escapeHtml(value)}</td>
            </tr>`
          )
          .join("")}
      </table>
      <p style="margin-top:16px;font-size:12px;color:#475569;">
        Log in to your Admin Dashboard to assign this lead and schedule a follow-up.
      </p>
    </div>
  `;

  return {
    subject,
    text: lines.join("\n"),
    html,
  };
}

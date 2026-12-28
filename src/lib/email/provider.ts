import { Resend } from "resend";

export interface EmailSendResult {
  ok: boolean;
  providerMessageId?: string;
  error?: string;
}

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

/**
 * Transactional email adapter (defaults to Resend).
 * Never throws so a failed notification NEVER loses a saved lead.
 */
export async function sendTransactionalEmail(
  payload: EmailPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    return {
      ok: false,
      error: "Email provider not configured (RESEND_API_KEY or EMAIL_FROM missing).",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
      replyTo: payload.replyTo,
    });

    if (error) {
      return { ok: false, error: error.message || "Email send failed." };
    }

    return { ok: true, providerMessageId: data?.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unexpected email error.",
    };
  }
}

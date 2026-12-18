// Shared delivery for website enquiries (contact form, quotation form, chat leads).
// Configure in .env (see README): RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL), and/or CONTACT_WEBHOOK_URL.
import "server-only";

export function deliveryConfigured() {
  const e = process.env;
  return Boolean((e.RESEND_API_KEY && e.CONTACT_TO_EMAIL) || e.CONTACT_WEBHOOK_URL);
}

/**
 * Sends one enquiry by every configured channel. Returns { delivered: string[], failed: string[] }.
 * Never throws for a delivery failure — the caller decides what counts as success.
 */
export async function deliverEnquiry({ subject, text, replyTo, payload }) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } = process.env;
  const delivered = [];
  const failed = [];
  const timeout = () => AbortSignal.timeout(10_000);

  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL || "Marble Doctor Website <onboarding@resend.dev>",
          to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          text,
        }),
        signal: timeout(),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
      delivered.push("email");
    } catch (err) {
      console.error("[delivery] email failed:", err.message);
      failed.push("email");
    }
  }
  if (CONTACT_WEBHOOK_URL) {
    try {
      const res = await fetch(CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, text, ...payload }),
        signal: timeout(),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      delivered.push("webhook");
    } catch (err) {
      console.error("[delivery] webhook failed:", err.message);
      failed.push("webhook");
    }
  }
  return { delivered, failed };
}

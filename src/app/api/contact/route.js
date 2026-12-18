import { validateEnquiry } from "@/lib/validateEnquiry";
import { deliverEnquiry, deliveryConfigured } from "@/lib/delivery";

const json = (body, status = 200) => Response.json(body, { status });
const clean = (s) => (s ?? "").toString().trim().slice(0, 5000);

/**
 * Receives contact + quotation enquiries.
 * Delivery (configure in .env — see README):
 *   RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL)  → email via Resend's REST API
 *   CONTACT_WEBHOOK_URL                                        → JSON POST to any webhook (Zapier, Make, Slack…)
 * With neither configured, development logs the enquiry; production returns 503 so no lead is silently lost.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Invalid request." }, 400);
  }

  const kind = body.kind === "quotation" ? "quotation" : "contact";
  // Honeypot: pretend success for bots
  if (clean(body.website)) return json({ ok: true, message: "Thank you — your message has been sent." });

  const errors = validateEnquiry(body, kind);
  if (Object.keys(errors).length) return json({ message: "Please correct the highlighted fields.", errors }, 422);

  const enquiry = {
    kind,
    firstName: clean(body.firstName),
    lastName: clean(body.lastName),
    email: clean(body.email),
    phone: clean(body.phone),
    subject: kind === "contact" ? clean(body.subject) : undefined,
    service: kind === "quotation" ? clean(body.service) : undefined,
    message: clean(body.message),
    receivedAt: new Date().toISOString(),
  };

  const subject =
    kind === "quotation"
      ? `Quotation request: ${enquiry.service} — ${enquiry.firstName} ${enquiry.lastName}`.trim()
      : `Website enquiry${enquiry.subject ? `: ${enquiry.subject}` : ""} — ${enquiry.firstName} ${enquiry.lastName}`.trim();
  const text = [
    `Type: ${kind === "quotation" ? "Quotation request" : "Contact form"}`,
    `Name: ${enquiry.firstName} ${enquiry.lastName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "—"}`,
    enquiry.service && `Service: ${enquiry.service}`,
    enquiry.subject && `Subject: ${enquiry.subject}`,
    "",
    enquiry.message,
  ]
    .filter((l) => l !== undefined && l !== false)
    .join("\n");

  if (!deliveryConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Delivery not configured — enquiry received in development:\n" + text);
    } else {
      console.error("[contact] No delivery method configured (set RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL).");
      return json({ message: "Online enquiries are temporarily unavailable." }, 503);
    }
  } else {
    const { delivered } = await deliverEnquiry({ subject, text, replyTo: enquiry.email, payload: enquiry });
    if (!delivered.length) return json({ message: "Sorry, your message could not be sent." }, 502);
  }

  return json({
    ok: true,
    message:
      kind === "quotation"
        ? "Thank you — your quotation request has been sent. Our team will contact you shortly."
        : "Thank you — your message has been sent. Our team will get back to you shortly.",
  });
}

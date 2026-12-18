// POST /api/chat/leads — stores an enquiry the customer submitted from the chat, with explicit consent.
// Success (201) is returned only after storage or delivery is confirmed. Leads are never served publicly.
import { saveLead, leadStorageConfigured } from "@/lib/chatbot/lead-store";
import { clientIp, rateLimit } from "@/lib/chatbot/rate-limit";
import { validateLead } from "@/lib/chatbot/validation";
import { fallbackContact, jsonError, noStore, readJson, sameOrigin } from "@/lib/chatbot/http";

const MIN_FILL_MS = 2500; // humans can't fill the form faster than this

export async function POST(request) {
  if (!sameOrigin(request)) return jsonError(403, "forbidden", "Forbidden.");

  const ip = clientIp(request);
  const limited = rateLimit(ip, [
    { name: "lead-hour", limit: 5, windowMs: 3_600_000 },
    { name: "lead-day", limit: 15, windowMs: 86_400_000 },
  ]);
  if (!limited.ok) {
    return jsonError(429, "too_many_requests", `Too many submissions. Please try again later, or ${fallbackContact.toLowerCase()}`, {
      "Retry-After": String(limited.retryAfter),
    });
  }

  const { body, error } = await readJson(request, 16 * 1024);
  if (error) return error;

  // Spam checks: hidden honeypot field and a minimum time between opening and submitting the form.
  const startedAt = Number(body?.startedAt);
  if (body?.website || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return jsonError(400, "rejected", "Your submission couldn't be accepted. Please try again.");
  }

  const { lead, errors } = validateLead(body);
  if (Object.keys(errors).length) return Response.json({ error: "Please correct the highlighted fields.", code: "invalid", errors }, { status: 422, headers: noStore });

  if (!leadStorageConfigured()) {
    console.error("[leads] No lead storage configured (set LEADS_FILE_PATH, RESEND_API_KEY + CONTACT_TO_EMAIL, or CONTACT_WEBHOOK_URL).");
    return jsonError(503, "not_configured", `Online enquiries are temporarily unavailable. ${fallbackContact}`);
  }

  const result = await saveLead(lead);
  if (!result.ok) return jsonError(502, "not_saved", `Sorry, your details couldn't be sent. ${fallbackContact}`);

  return Response.json(
    { ok: true, reference: result.id.slice(0, 8).toUpperCase(), message: "Thank you — your details have been sent to the Marble Doctor team." },
    { status: 201, headers: noStore },
  );
}

export function GET() {
  return jsonError(405, "method_not_allowed", "Use POST.", { Allow: "POST" });
}

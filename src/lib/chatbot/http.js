// Small helpers shared by the chat API routes.
import { contact } from "@/data/company";

export const noStore = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

export const jsonError = (status, code, error, extraHeaders = {}) =>
  Response.json({ error, code }, { status, headers: { ...noStore, ...extraHeaders } });

export const fallbackContact = `Please call ${contact.phone} or email ${contact.email}.`;

/** Rejects cross-site browser requests (a request from another website's page). */
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients (curl, server-to-server) — rate limiting still applies
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Reads a JSON body with a byte limit. Returns { body } or { error: Response }. */
export async function readJson(request, maxBytes) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) return { error: jsonError(413, "too_large", "Request is too large.") };
  const raw = await request.text();
  if (raw.length > maxBytes) return { error: jsonError(413, "too_large", "Request is too large.") };
  try {
    return { body: JSON.parse(raw) };
  } catch {
    return { error: jsonError(400, "invalid", "Invalid request.") };
  }
}

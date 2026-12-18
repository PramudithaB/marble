// Secure lead storage for chat enquiries (server-only; never served publicly).
// Leads are delivered by email/webhook (see src/lib/delivery.js) and, when LEADS_FILE_PATH is set
// (or in development), appended to a private JSON-lines file outside /public with owner-only permissions.
import "server-only";
import { randomUUID } from "node:crypto";
import { appendFile, chmod, mkdir } from "node:fs/promises";
import path from "node:path";
import { deliverEnquiry, deliveryConfigured } from "@/lib/delivery";

function leadFile() {
  if (process.env.LEADS_FILE_PATH) return path.resolve(process.env.LEADS_FILE_PATH);
  if (process.env.NODE_ENV !== "production") return path.resolve(".data/leads.jsonl");
  return null;
}

export function leadStorageConfigured() {
  return Boolean(leadFile()) || deliveryConfigured();
}

/** Returns { ok: true, id } only if at least one storage/delivery channel confirmed the lead. */
export async function saveLead(lead, meta = {}) {
  const record = { id: randomUUID(), receivedAt: new Date().toISOString(), source: "website-chat", ...lead, consent: true, ...meta };
  const channels = [];

  const file = leadFile();
  if (file) {
    try {
      await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
      await appendFile(file, JSON.stringify(record) + "\n", { mode: 0o600 });
      await chmod(file, 0o600).catch(() => {});
      channels.push("file");
    } catch (err) {
      console.error("[leads] file storage failed:", err.message);
    }
  }

  const text = [
    "New enquiry from the website chat assistant",
    "",
    `Name: ${record.fullName}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email || "—"}`,
    `Service: ${record.service}`,
    `Location: ${record.location}`,
    `Approx. area: ${record.area || "—"}`,
    "",
    record.message || "(no message)",
    "",
    `Lead ID: ${record.id} · ${record.receivedAt} · Customer consented to be contacted.`,
  ].join("\n");
  const { delivered } = await deliverEnquiry({
    subject: `Chat enquiry: ${record.service} — ${record.fullName} (${record.location})`,
    text,
    replyTo: record.email || undefined,
    payload: { type: "chat-lead", ...record },
  });
  channels.push(...delivered);

  return channels.length ? { ok: true, id: record.id, channels } : { ok: false };
}

// Validation and sanitisation for chat and lead requests. Treat every field as untrusted.
import { leadServiceOptions } from "@/data/chatbot/suggested-questions";

export const LIMITS = {
  userMessage: 1000,
  assistantMessage: 4000,
  historyMessages: 30, // accepted from the client
  contextMessages: 12, // actually sent to the model
  bodyBytes: 64 * 1024,
};

// Strip control characters (keep newlines/tabs), collapse runaway whitespace.
export function sanitizeText(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F‪-‮⁦-⁩]/g, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim()
    .slice(0, max);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Normalise a phone number; accepts Sri Lankan (07X…, +94…) and international numbers. */
export function normalizePhone(raw) {
  const s = String(raw ?? "").trim();
  if (!/^[+()\d\s.-]{7,22}$/.test(s)) return null;
  const digits = s.replace(/\D/g, "");
  if (/^0\d{9}$/.test(digits)) return `+94${digits.slice(1)}`; // 0771234567
  if (/^94\d{9}$/.test(digits)) return `+${digits}`; // 94771234567
  if (/^\d{9}$/.test(digits) && /^7/.test(digits)) return `+94${digits}`; // 771234567
  if (s.startsWith("+") && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

export function validateLead(input) {
  const v = (k, max = 200) => sanitizeText(input?.[k], max);
  const lead = {
    fullName: v("fullName", 80),
    phone: v("phone", 30),
    email: v("email", 120),
    service: v("service", 80),
    location: v("location", 120),
    area: v("area", 40),
    message: v("message", 2000),
  };
  const errors = {};
  if (lead.fullName.length < 2) errors.fullName = "Please enter your full name.";
  const phone = normalizePhone(lead.phone);
  if (!lead.phone) errors.phone = "Please enter your phone number.";
  else if (!phone) errors.phone = "Please enter a valid phone number (e.g. 077 123 4567 or +94 77 123 4567).";
  if (lead.email && !EMAIL.test(lead.email)) errors.email = "Please enter a valid email address, or leave it empty.";
  if (!leadServiceOptions.includes(lead.service)) errors.service = "Please select a service.";
  if (lead.location.length < 2) errors.location = "Please enter the property location (city or area).";
  if (input?.consent !== true) errors.consent = "Please confirm that Marble Doctor may contact you.";
  return { lead: { ...lead, phone: phone ?? lead.phone }, errors };
}

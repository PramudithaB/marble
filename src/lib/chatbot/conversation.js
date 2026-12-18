// Stateless, session-based conversation handling: the browser keeps the active conversation in
// sessionStorage and sends it with each request; the server stores nothing.
import { LIMITS, sanitizeText } from "./validation";
import { LEAD_FORM_TOKEN } from "./system-prompt";

/** Returns { messages } (oldest → newest, ending with the user's message) or { error }. */
export function prepareConversation(body) {
  if (!body || !Array.isArray(body.messages)) return { error: "Invalid request." };
  if (body.messages.length === 0) return { error: "Please type a message." };
  if (body.messages.length > LIMITS.historyMessages * 2) return { error: "This conversation is too long. Please start a new conversation." };

  const messages = [];
  for (const m of body.messages.slice(-LIMITS.historyMessages)) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return { error: "Invalid request." };
    const max = m.role === "user" ? LIMITS.userMessage : LIMITS.assistantMessage;
    if (typeof m.content !== "string") return { error: "Invalid request." };
    if (m.role === "user" && m.content.length > LIMITS.userMessage) return { error: `Please keep messages under ${LIMITS.userMessage} characters.` };
    const content = sanitizeText(m.content.split(LEAD_FORM_TOKEN).join(""), max);
    if (content) messages.push({ role: m.role, content });
  }
  const last = messages.at(-1);
  if (!last || last.role !== "user") return { error: "Please type a message." };

  // Merge consecutive same-role turns (e.g. after a failed reply) and keep the recent window.
  const merged = [];
  for (const m of messages) {
    if (merged.at(-1)?.role === m.role) merged.at(-1).content += `\n${m.content}`;
    else merged.push({ ...m });
  }
  let windowed = merged.slice(-LIMITS.contextMessages);
  if (windowed[0]?.role === "assistant") windowed = windowed.slice(1);
  return { messages: windowed };
}

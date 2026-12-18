// POST /api/chat — streams an answer from the AI, grounded in the verified Marble Doctor knowledge base.
// Request:  { messages: [{ role: "user" | "assistant", content: string }, …] }  (the active session's history)
// Response: text/plain stream of the reply. Errors before streaming → JSON { error, code } with an HTTP status.
//           An error after streaming has started is signalled in-band with "[[STREAM_ERROR:<code>]]".
import { prepareConversation } from "@/lib/chatbot/conversation";
import { formatContext, retrieve } from "@/lib/chatbot/knowledge-retrieval";
import { aiConfig, streamChat } from "@/lib/chatbot/openai";
import { buildSystemPrompt } from "@/lib/chatbot/system-prompt";
import { clientIp, rateLimit } from "@/lib/chatbot/rate-limit";
import { LIMITS } from "@/lib/chatbot/validation";
import { fallbackContact, jsonError, noStore, readJson, sameOrigin } from "@/lib/chatbot/http";

const FRIENDLY = {
  not_configured: [503, `The AI assistant isn't available right now. ${fallbackContact}`],
  rate_limited: [503, "The assistant is very busy right now. Please try again in a moment."],
  timeout: [504, "The assistant took too long to reply. Please try again."],
  auth: [502, `The AI assistant isn't available right now. ${fallbackContact}`],
  bad_request: [502, `The assistant couldn't answer that. Please try rephrasing, or ${fallbackContact.toLowerCase()}`],
  upstream: [502, "The assistant is having trouble right now. Please try again."],
  network: [502, "The assistant couldn't be reached. Please try again."],
  aborted: [499, "Request cancelled."],
};

export async function POST(request) {
  if (!sameOrigin(request)) return jsonError(403, "forbidden", "Forbidden.");

  const ip = clientIp(request);
  const limited = rateLimit(ip, [
    { name: "chat-min", limit: 12, windowMs: 60_000 },
    { name: "chat-day", limit: 200, windowMs: 86_400_000 },
  ]);
  if (!limited.ok) {
    return jsonError(429, "too_many_requests", "You're sending messages too quickly. Please wait a moment and try again.", {
      "Retry-After": String(limited.retryAfter),
    });
  }

  const { body, error } = await readJson(request, LIMITS.bodyBytes);
  if (error) return error;
  const conv = prepareConversation(body);
  if (conv.error) return jsonError(400, "invalid", conv.error);

  const cfg = aiConfig();
  if (!cfg.apiKey || !cfg.model) {
    console.error("[chat] OPENAI_API_KEY / OPENAI_MODEL not set.");
    return jsonError(FRIENDLY.not_configured[0], "not_configured", FRIENDLY.not_configured[1]);
  }

  const results = retrieve(conv.messages);
  const system = buildSystemPrompt(formatContext(results));
  const iterator = streamChat({ system, messages: conv.messages, signal: request.signal });

  // Wait for the first piece of text so failures before streaming get a real HTTP status.
  let first;
  try {
    first = await iterator.next();
  } catch (err) {
    const [status, message] = FRIENDLY[err.code] ?? FRIENDLY.upstream;
    if (err.code !== "aborted") console.error(`[chat] ${err.code ?? "error"}: ${err.message}`);
    return jsonError(status, err.code ?? "upstream", message);
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        if (!first.done) controller.enqueue(encoder.encode(first.value));
        for await (const delta of iterator) controller.enqueue(encoder.encode(delta));
      } catch (err) {
        if (err.code !== "aborted") {
          console.error(`[chat] stream ${err.code ?? "error"}: ${err.message}`);
          controller.enqueue(encoder.encode(`\n[[STREAM_ERROR:${err.code ?? "upstream"}]]`));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      iterator.return?.();
    },
  });

  return new Response(stream, {
    headers: {
      ...noStore,
      "Content-Type": "text/plain; charset=utf-8",
      "X-Knowledge-Sources": results.map((r) => r.chunk.id).join(","),
    },
  });
}

export function GET() {
  return jsonError(405, "method_not_allowed", "Use POST.", { Allow: "POST" });
}

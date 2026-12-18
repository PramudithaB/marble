// Reusable OpenAI service layer (server-only). Streams Chat Completions over fetch — no SDK needed.
// Env: OPENAI_API_KEY (required), OPENAI_MODEL (required), OPENAI_BASE_URL (optional, for proxies/tests),
//      OPENAI_MAX_OUTPUT_TOKENS (optional, default 700), OPENAI_TIMEOUT_MS (optional, default 30000).
import "server-only";

export class AIError extends Error {
  constructor(code, message, { status, retryAfter } = {}) {
    super(message);
    this.code = code; // not_configured | rate_limited | timeout | auth | bad_request | upstream | network
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export function aiConfig() {
  return {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL,
    baseUrl: (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, ""),
    maxTokens: Number(process.env.OPENAI_MAX_OUTPUT_TOKENS) || 700,
    timeoutMs: Number(process.env.OPENAI_TIMEOUT_MS) || 30_000,
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openStream({ system, messages, signal }) {
  const cfg = aiConfig();
  if (!cfg.apiKey || !cfg.model) throw new AIError("not_configured", "OPENAI_API_KEY and OPENAI_MODEL must be set.");

  const timeout = AbortSignal.timeout(cfg.timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  let res;
  try {
    res = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: cfg.model,
        stream: true,
        max_completion_tokens: cfg.maxTokens,
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal: combined,
    });
  } catch (err) {
    if (timeout.aborted) throw new AIError("timeout", "The AI service took too long to respond.");
    if (signal?.aborted) throw new AIError("aborted", "Request cancelled.");
    throw new AIError("network", `Could not reach the AI service: ${err.message}`);
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    const retryAfter = Number(res.headers.get("retry-after")) || undefined;
    if (res.status === 429) throw new AIError("rate_limited", "AI service rate limit reached.", { status: 429, retryAfter });
    if (res.status === 401 || res.status === 403) throw new AIError("auth", `AI service rejected the API key (${res.status}).`, { status: res.status });
    if (res.status === 400 || res.status === 404) throw new AIError("bad_request", `AI request rejected (${res.status}): ${detail.slice(0, 300)}`, { status: res.status });
    throw new AIError("upstream", `AI service error (${res.status}).`, { status: res.status });
  }
  return { res, timeout };
}

/**
 * Streams the assistant reply as text deltas. Retries once on transient errors
 * (network / 5xx / 429 with a short Retry-After) before any text has been produced.
 */
export async function* streamChat({ system, messages, signal }) {
  let opened;
  for (let attempt = 0; ; attempt++) {
    try {
      opened = await openStream({ system, messages, signal });
      break;
    } catch (err) {
      const transient = err.code === "network" || err.code === "upstream" || (err.code === "rate_limited" && (err.retryAfter ?? 1) <= 2);
      if (attempt >= 1 || !transient) throw err;
      await sleep(err.retryAfter ? err.retryAfter * 1000 : 600);
    }
  }

  const { res, timeout } = opened;
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let produced = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") return;
        let json;
        try {
          json = JSON.parse(data);
        } catch {
          continue;
        }
        if (json.error) throw new AIError("upstream", json.error.message || "AI stream error.");
        const delta = json.choices?.[0]?.delta?.content;
        if (delta) {
          produced = true;
          yield delta;
        }
      }
    }
  } catch (err) {
    if (err instanceof AIError) throw err;
    if (timeout.aborted) throw new AIError("timeout", "The AI service took too long to respond.");
    throw new AIError("network", `AI stream interrupted: ${err.message}`);
  } finally {
    reader.releaseLock?.();
  }
  if (!produced) throw new AIError("upstream", "The AI service returned an empty reply.");
}

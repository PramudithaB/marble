// Fixed-window in-memory rate limiter, per client IP.
// It protects a single server instance. On multi-instance/serverless hosting, put a shared limiter
// (e.g. Upstash Redis or the host's firewall rules) in front as well — see docs/CHATBOT.md.
const buckets = new Map();

export function clientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || request.headers.get("x-real-ip") || "unknown").trim();
}

/** rules: [{ name, limit, windowMs }]. Returns { ok: true } or { ok: false, retryAfter } (seconds). */
export function rateLimit(key, rules) {
  const now = Date.now();
  if (buckets.size > 10_000) for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
  for (const r of rules) {
    const id = `${r.name}:${key}`;
    let b = buckets.get(id);
    if (!b || b.reset < now) b = { count: 0, reset: now + r.windowMs };
    if (b.count >= r.limit) return { ok: false, retryAfter: Math.ceil((b.reset - now) / 1000) };
    b.count += 1;
    buckets.set(id, b);
  }
  return { ok: true };
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const MAX_BUCKETS = 2_000;

export function createRateLimiter({ limit = MAX_REQUESTS, windowMs = WINDOW_MS } = {}) {
  const buckets = new Map();

  return (key, now = Date.now()) => {
    let bucket = buckets.get(key);
    if (!bucket || now - bucket.startedAt >= windowMs) {
      bucket = { startedAt: now, count: 0 };
      buckets.set(key, bucket);
    }

    if (bucket.count >= limit) {
      return { allowed: false, retryAfter: Math.max(1, Math.ceil((bucket.startedAt + windowMs - now) / 1000)) };
    }

    bucket.count++;
    if (buckets.size > MAX_BUCKETS) {
      for (const [bucketKey, value] of buckets) {
        if (now - value.startedAt >= windowMs || buckets.size > MAX_BUCKETS) buckets.delete(bucketKey);
      }
    }
    return { allowed: true, retryAfter: 0 };
  };
}

const serverState = globalThis;
serverState.__aiResearchRateLimiter ??= createRateLimiter();

export function enforceApiRateLimit(request) {
  const forwarded = request.headers.get("x-vercel-forwarded-for")
    || request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for");
  const clientKey = forwarded?.split(",")[0].trim() || "unknown";
  const result = serverState.__aiResearchRateLimiter(clientKey);
  if (result.allowed) return null;

  return Response.json(
    { error: "Trop de requêtes. Veuillez attendre avant de réessayer." },
    { status: 429, headers: { "Retry-After": String(result.retryAfter), "Cache-Control": "no-store" } },
  );
}

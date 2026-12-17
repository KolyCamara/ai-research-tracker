import { call, clean, labQueries } from "../../../lib/openalex.js";
import { classify } from "../../../lib/method.js";
import { apiErrorResponse } from "../../../lib/api-error.js";
import { enforceApiRateLimit } from "../../../lib/api-rate-limit.js";

export async function GET(req) {
  const limited = enforceApiRateLimit(req);
  if (limited) return limited;
  const term = clean(new URL(req.url).searchParams.get("term"));
  if (term.length < 2) return Response.json({ error: "Enter a term of at least two characters.", code: "INVALID_INPUT" }, { status: 400 });
  const q = labQueries(term);
  try {
    const [b, ab] = await Promise.all([call(q.b), call(q.ab)]);
    const B = b.meta.count, AB = ab.meta.count;
    const r = B ? (100 * AB) / B : 0;
    return Response.json({ term, b: B, ab: AB, ratio: r, verdict: B ? classify(r) : "exclude" });
  } catch (e) {
    return apiErrorResponse(e);
  }
}

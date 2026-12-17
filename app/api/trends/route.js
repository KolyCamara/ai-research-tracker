import { call, clean, country, queries, unionByYear } from "../../../lib/openalex.js";
import { apiErrorResponse } from "../../../lib/api-error.js";
import { enforceApiRateLimit } from "../../../lib/api-rate-limit.js";

export async function GET(req) {
  const limited = enforceApiRateLimit(req);
  if (limited) return limited;
  const p = new URL(req.url).searchParams;
  const q = queries({ topic: clean(p.get("topic")), cc: country(p.get("country")) });
  try {
    const k = await call(q.keywords);
    const c = await call(q.category);
    const x = await call(q.both);
    return Response.json({ years: unionByYear(k, c, x) });
  } catch (e) {
    return apiErrorResponse(e);
  }
}

import { call, clean, country, queries, BREAKDOWNS } from "../../../lib/openalex.js";
import { apiErrorResponse } from "../../../lib/api-error.js";
import { enforceApiRateLimit } from "../../../lib/api-rate-limit.js";

export async function GET(req) {
  const limited = enforceApiRateLimit(req);
  if (limited) return limited;
  const p = new URL(req.url).searchParams;
  const by = BREAKDOWNS[p.get("by")];
  if (!by) return Response.json({ error: "Unknown breakdown.", code: "INVALID_INPUT" }, { status: 400 });
  const q = queries({ topic: clean(p.get("topic")), cc: country(p.get("country")) });
  try {
    const r = await call(q.breakdown(by));
    const rows = (r.group_by || []).slice(0, 10).map((g) => ({ key: g.key, label: g.key_display_name, count: g.count }));
    return Response.json({ rows, total: r.meta?.count ?? 0 });
  } catch (e) {
    return apiErrorResponse(e);
  }
}

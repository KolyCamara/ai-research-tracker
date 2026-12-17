import { call, clean, labQueries, abstractText } from "../../../lib/openalex.js";
import { apiErrorResponse } from "../../../lib/api-error.js";
import { enforceApiRateLimit } from "../../../lib/api-rate-limit.js";

export async function GET(req) {
  const limited = enforceApiRateLimit(req);
  if (limited) return limited;
  const p = new URL(req.url).searchParams;
  const term = clean(p.get("term"));
  if (term.length < 2) return Response.json({ error: "Enter a term of at least two characters.", code: "INVALID_INPUT" }, { status: 400 });
  const seed = Math.abs(parseInt(p.get("seed"), 10) || 42) % 100000;
  try {
    const r = await call(labQueries(term).sample(seed));
    return Response.json({
      records: r.results.map((w) => ({ id: w.id, title: w.title, year: w.publication_year, url: w.doi || w.id, abstract: abstractText(w.abstract_inverted_index) })),
    });
  } catch (e) {
    return apiErrorResponse(e);
  }
}

// Runs every query shape against the real API: OPENALEX_API_KEY=... npm run check:live
import { call, queries, labQueries, BREAKDOWNS } from "../lib/openalex.js";

const q = queries();
const lab = labQueries("large language model");
const checks = { keywords: q.keywords, category: q.category, both: q.both, b: lab.b, ab: lab.ab, sample: lab.sample(42) };
for (const [name, field] of Object.entries(BREAKDOWNS)) checks[name] = q.breakdown(field);

let failed = 0;
for (const [name, params] of Object.entries(checks)) {
  try {
    const r = await call(params);
    console.log("OK  ", name, r.meta?.count);
  } catch (e) {
    failed++;
    console.log("FAIL", name, e.message);
  }
}
process.exit(failed ? 1 : 0);

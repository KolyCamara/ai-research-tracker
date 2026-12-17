import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_TERMS, TABLE2, TABLE3, TABLE4 } from "../lib/data.js";
import { ratio, classify, audit, fullQuery } from "../lib/method.js";
import { buildUrl, queries, unionByYear, clean, abstractText, labQueries, BOUNDED_CORE_TERMS, START_YEAR, CURRENT_YEAR, YEARS } from "../lib/openalex.js";
import { createRateLimiter } from "../lib/api-rate-limit.js";
import { localizedCountryName, messages, translate } from "../lib/i18n.js";

test("table sizes match the paper: 28 + 84 + 92 = 204", () => {
  assert.deepEqual([TABLE2.length, TABLE3.length, TABLE4.length], [28, 84, 92]);
  assert.equal(new Set(ALL_TERMS.map((t) => t.name)).size, 204);
});
test("hit ratios fall in each table's published range", () => {
  for (const t of TABLE2) assert.ok(ratio(t) >= 70 && ratio(t) <= 98, `${t.name} ${ratio(t)}`);
  for (const t of TABLE3) assert.ok(ratio(t) >= 30 && ratio(t) <= 70.05, `${t.name} ${ratio(t)}`);
  for (const t of TABLE4) assert.ok(ratio(t) <= 30, `${t.name} ${ratio(t)}`);
});
test("manual decisions follow the noise rule, except the known inconsistency", () => {
  const odd = TABLE3.filter((t) => t.include !== t.n > 12).map((t) => t.name);
  assert.deepEqual(odd, ["Statistical Relational Learning"]);
});
test("final strategy has 28 + 61 expanded terms", () => assert.equal(audit().finalTerms, 89));
test("classification thresholds", () => {
  assert.equal(classify(70), "include");
  assert.equal(classify(30), "exclude");
  assert.equal(classify(50), "review");
});
test("date range follows the current year and exposes its bounded core", () => {
  assert.equal(START_YEAR, 2015);
  assert.equal(CURRENT_YEAR, new Date().getUTCFullYear());
  assert.equal(YEARS, `2015-${CURRENT_YEAR}`);
  assert.equal(BOUNDED_CORE_TERMS.length, 5);
});
test("API rate limiter resets after its window", () => {
  const limit = createRateLimiter({ limit: 2, windowMs: 1000 });
  assert.equal(limit("client", 0).allowed, true);
  assert.equal(limit("client", 1).allowed, true);
  assert.deepEqual(limit("client", 2), { allowed: false, retryAfter: 1 });
  assert.equal(limit("client", 1000).allowed, true);
});
test("English and French interfaces have matching translations", () => {
  assert.deepEqual(Object.keys(messages.en).sort(), Object.keys(messages.fr).sort());
  assert.equal(translate("en", "dashboard.total", { start: 2015, end: 2026 }), "Articles, 2015–2026");
  assert.equal(translate("fr", "language.switch"), "English");
  assert.equal(localizedCountryName("https://openalex.org/countries/US", "United States", "fr"), "États-Unis");
  assert.equal(localizedCountryName("https://openalex.org/institutions/I1", "Example Institute", "fr"), "Example Institute");
});
test("longest request stays under the 8,190-byte URL limit", () => {
  process.env.OPENALEX_API_KEY = "x".repeat(40);
  const q = queries({ topic: "t".repeat(60), cc: "US" });
  for (const p of [q.keywords, q.both, q.breakdown("authorships.institutions.id")]) assert.ok(buildUrl(p).length < 8190, String(buildUrl(p).length));
  assert.ok(!/[*?$]/.test(fullQuery()));
  assert.ok(buildUrl(labQueries("large language model").sample(42)).length < 8190);
});
test("union uses inclusion-exclusion", () => {
  const g = (count) => ({ group_by: [{ key: "2020", count }] });
  assert.deepEqual(unionByYear(g(10), g(5), g(3)), [{ year: "2020", keywords: 10, total: 12 }]);
});
test("user input cannot inject operators", () => assert.equal(clean('x") OR ("y'), "x y"));
test("abstracts are rebuilt in order", () => assert.equal(abstractText({ world: [1], hello: [0] }), "hello world"));

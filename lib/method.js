import { CORE, TABLE2, TABLE3, ALL_TERMS } from "./data.js";

export const ratio = (t) => (t.b ? (100 * t.ab) / t.b : 0);

/** Paper's two-step rule: >= high include, <= low exclude, otherwise manual check. */
export function classify(r, low = 30, high = 70) {
  if (r >= high) return "include";
  if (r <= low) return "exclude";
  return "review";
}

export const quote = (p) => `"${p}"`;
export const orQuery = (phrases) => phrases.map(quote).join(" OR ");

/** Terms the paper keeps in its final strategy. Table 5 keeps Statistical Relational Learning
 *  although Table 3 marks it "Exclude"; we follow Table 5 (the published query). */
export const FINAL_TERMS = [
  ...TABLE2,
  ...TABLE3.filter((t) => t.include || t.name === "Statistical Relational Learning"),
];

export const fullPhrases = () => [...new Set([...CORE, ...FINAL_TERMS.flatMap((t) => t.phrases)])];
export const fullQuery = () => orQuery(fullPhrases());
export const coreQuery = () => orQuery(CORE);

export const BOUNDED_CORE_TERMS = [
  "artificial intelligence",
  "machine learning",
  "deep learning",
  "neural network",
  "natural language processing",
];

/** Internal consistency checks on the published tables. */
export function audit() {
  const count = (f) => ALL_TERMS.filter(f).length;
  return {
    table2: count((t) => t.table === 2),
    table3: count((t) => t.table === 3),
    table4: count((t) => t.table === 4),
    total: ALL_TERMS.length,
    table3Included: count((t) => t.table === 3 && t.include),
    finalTerms: FINAL_TERMS.length,
  };
}

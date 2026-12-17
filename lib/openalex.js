import { orQuery } from "./method.js";
import { ALL_TERMS } from "./data.js";

export const START_YEAR = 2015;
export const CURRENT_YEAR = new Date().getUTCFullYear();
export const YEARS = `${START_YEAR}-${CURRENT_YEAR}`;
export const AI_SUBFIELD = "primary_topic.subfield.id:1702";

export const clean = (s) => String(s || "").replace(/[^\p{L}\p{N} -]/gu, " ").replace(/\b(AND|OR|NOT)\b/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
export const country = (s) => (/^[A-Z]{2}$/.test(s || "") ? s : "");

const baseFilter = (cc) => [`type:article`, `language:en`, `publication_year:${YEARS}`, cc && `authorships.countries:${cc}`].filter(Boolean).join(",");
const MIN_REQUEST_INTERVAL_MS = 600;
const MAX_RETRIES = 1;
let requestQueue = Promise.resolve();
let lastRequestAt = 0;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function queuedFetch(url) {
  const task = requestQueue.then(async () => {
    const delay = Math.max(0, MIN_REQUEST_INTERVAL_MS - (Date.now() - lastRequestAt));
    if (delay) await wait(delay);
    lastRequestAt = Date.now();
    return fetch(url, { next: { revalidate: 86400 } });
  });
  requestQueue = task.then(() => undefined, () => undefined);
  return task;
}

function retryDelay(response) {
  const value = response.headers.get("retry-after");
  if (value) {
    const seconds = Number(value);
    if (Number.isFinite(seconds)) return Math.max(1000, seconds * 1000);
    const date = Date.parse(value);
    if (Number.isFinite(date)) return Math.max(1000, date - Date.now());
  }
  return 1000;
}

export class OpenAlexError extends Error {
  constructor(status, message, retryAfter = 0) {
    super(message);
    this.name = "OpenAlexError";
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export function buildUrl(params) {
  const u = new URL("https://api.openalex.org/works");
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") u.searchParams.set(k, v);
  if (process.env.OPENALEX_API_KEY) u.searchParams.set("api_key", process.env.OPENALEX_API_KEY);
  return u.toString();
}

export async function call(params) {
  const url = buildUrl(params);
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const res = await queuedFetch(url);
    if (res.ok) return res.json();

    const retryAfter = res.status === 429 ? retryDelay(res) : 0;
    const retryable = res.status === 429 || [502, 503, 504].includes(res.status);
    if (retryable && attempt < MAX_RETRIES) {
      await wait(retryAfter || 1000);
      continue;
    }

    const body = await res.json().catch(() => ({}));
    // Never echo the request URL: it contains the API key.
    const message = res.status === 429
      ? "OpenAlex limite temporairement les requêtes. Réessayez dans quelques instants."
      : `OpenAlex ${res.status}: ${body.message || body.error || "requête impossible"}`;
    throw new OpenAlexError(res.status, message, retryAfter);
  }
}

export const BOUNDED_CORE_TERMS = [
  "artificial intelligence",
  "machine learning",
  "deep learning",
  "neural network",
  "natural language processing",
];

const boundedCoreQuery = () => orQuery(BOUNDED_CORE_TERMS);

const withTopic = (topic) => (topic ? `"${topic}"` : '"artificial intelligence"');

export function queries({ topic = "", cc = "" } = {}) {
  const search = withTopic(topic);
  const filter = baseFilter(cc);
  return {
    keywords: { "search.title_and_abstract": search, filter, group_by: "publication_year" },
    category: { "search.title_and_abstract": topic ? `"${topic}"` : "", filter: `${filter},${AI_SUBFIELD}`, group_by: "publication_year" },
    both: { "search.title_and_abstract": search, filter: `${filter},${AI_SUBFIELD}`, group_by: "publication_year" },
    breakdown: (group_by) => ({ "search.title_and_abstract": search, filter, group_by }),
  };
}

export const BREAKDOWNS = {
  countries: "authorships.countries",
  institutions: "authorships.institutions.id",
  funders: "funders.id",
  fields: "primary_topic.field.id",
};

/** #1-#3 OR #4 cannot be one request, so use |K ∪ C| = |K| + |C| - |K ∩ C|. */
export function unionByYear(keywords, category, both) {
  const toMap = (r) => Object.fromEntries((r.group_by || []).map((g) => [g.key, g.count]));
  const k = toMap(keywords), c = toMap(category), x = toMap(both);
  return [...new Set([...Object.keys(k), ...Object.keys(c)])].sort().map((year) => ({
    year,
    keywords: k[year] || 0,
    total: (k[year] || 0) + (c[year] || 0) - (x[year] || 0),
  }));
}

export function termPhrases(term) {
  const known = ALL_TERMS.find((t) => t.name.toLowerCase() === term.toLowerCase());
  return known ? known.phrases : [term];
}

export function labQueries(term) {
  const t = orQuery(termPhrases(term));
  const common = { filter: baseFilter(""), per_page: 1, select: "id" };
  const core = boundedCoreQuery();
  return {
    b: { ...common, "search.title_and_abstract": t },
    ab: { ...common, "search.title_and_abstract": `(${t}) AND (${core})` },
    sample: (seed) => ({
      "search.title_and_abstract": `(${t}) NOT (${core})`, filter: baseFilter(""),
      sample: 25, seed, per_page: 25, select: "id,title,publication_year,doi,abstract_inverted_index",
    }),
  };
}

export function abstractText(index) {
  if (!index) return "";
  const words = [];
  for (const [w, positions] of Object.entries(index)) for (const p of positions) words[p] = w;
  return words.filter(Boolean).join(" ").slice(0, 1200);
}

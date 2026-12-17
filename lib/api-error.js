import { OpenAlexError } from "./openalex.js";

export function apiErrorResponse(error) {
  const isOpenAlexError = error instanceof OpenAlexError;
  const status = isOpenAlexError && error.status === 429 ? 503 : 502;
  const headers = isOpenAlexError && error.retryAfter
    ? { "Retry-After": String(Math.ceil(error.retryAfter / 1000)) }
    : undefined;
  const code = isOpenAlexError && error.status === 429 ? "OPENALEX_RATE_LIMIT" : "UPSTREAM";
  const message = error instanceof Error ? error.message : "Unexpected data provider error.";
  return Response.json({ error: message, code }, { status, headers });
}

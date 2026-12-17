import { OpenAlexError } from "./openalex.js";

export function apiErrorResponse(error) {
  const isOpenAlexError = error instanceof OpenAlexError;
  const status = isOpenAlexError && error.status === 429 ? 503 : 502;
  const headers = isOpenAlexError && error.retryAfter
    ? { "Retry-After": String(Math.ceil(error.retryAfter / 1000)) }
    : undefined;
  const message = error instanceof Error ? error.message : "Erreur inattendue du service de données.";
  return Response.json({ error: message }, { status, headers });
}

"use client";
import { useState } from "react";
import { fmt } from "../../components/Charts.js";
import { useLocale } from "../../components/LocaleProvider.js";
import { apiErrorMessage } from "../../lib/i18n.js";

export default function Lab() {
  const { locale, t } = useLocale();
  const [term, setTerm] = useState("large language model");
  const [hit, setHit] = useState(null);
  const [records, setRecords] = useState([]);
  const [marks, setMarks] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function get(url) {
    setBusy(true); setError("");
    try {
      const response = await fetch(url);
      const d = await response.json();
      if (!response.ok) throw new Error(apiErrorMessage(t, d, response.status));
      if (d.error) throw new Error(d.error);
      return d;
    } catch (e) {
      setError(e instanceof TypeError ? t("common.networkError") : e.message || t("api.upstreamError"));
      return null;
    } finally { setBusy(false); }
  }
  async function compute(e) {
    e.preventDefault(); setHit(null); setRecords([]); setMarks({});
    setHit(await get(`/api/hit?term=${encodeURIComponent(term)}`));
  }
  async function sample() {
    const d = await get(`/api/sample?term=${encodeURIComponent(hit.term)}&seed=42`);
    if (d) { setRecords(d.records); setMarks({}); }
  }

  const judged = Object.values(marks);
  const relevant = judged.filter(Boolean).length;
  const done = records.length > 0 && judged.length === records.length;
  const percentSuffix = locale === "fr" ? " %" : "%";

  return (
    <>
      <h1>{t("lab.title")}</h1>
      <p className="muted">{t("lab.description")}</p>
      <form className="row" onSubmit={compute}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} aria-label={t("lab.termLabel")} />
        <button className="primary" disabled={busy}>{busy ? t("lab.computing") : t("lab.compute")}</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {hit && (
        <section className="card">
          <div className="big">{new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(hit.ratio)}{percentSuffix}</div>
          <p><strong className={hit.verdict}>{t(`lab.verdict.${hit.verdict}`)}</strong></p>
          <p className="muted">{t("lab.denominator", { b: fmt(hit.b, locale), term: hit.term, ab: fmt(hit.ab, locale) })}</p>
          {hit.verdict === "review" && !records.length && <button onClick={sample} disabled={busy}>{t("lab.sample")}</button>}
        </section>
      )}
      {records.length > 0 && (
        <>
          <p><strong>{t("lab.judged", { judged: judged.length, total: records.length, relevant })}</strong>
            {done && <> {t("lab.result")} <strong className={relevant > records.length / 2 ? "include" : "exclude"}>
              {t(relevant > records.length / 2 ? "lab.lowNoise" : "lab.highNoise")}</strong></>}</p>
          {records.map((r) => (
            <article className="card" key={r.id}>
              <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> <span className="muted">({r.year})</span>
              <p>{r.abstract || t("lab.noAbstract")}</p>
              <div className="row">
                <button aria-pressed={marks[r.id] === true} className={marks[r.id] === true ? "primary" : ""} onClick={() => setMarks({ ...marks, [r.id]: true })}>{t("lab.relevant")}</button>
                <button aria-pressed={marks[r.id] === false} className={marks[r.id] === false ? "primary" : ""} onClick={() => setMarks({ ...marks, [r.id]: false })}>{t("lab.notRelevant")}</button>
              </div>
            </article>
          ))}
        </>
      )}
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { Columns, Bars, fmt } from "../components/Charts.js";
import { useLocale } from "../components/LocaleProvider.js";
import { apiErrorMessage, localizedCountryName, translate } from "../lib/i18n.js";

const COUNTRIES = [["", "dashboard.allCountries"], ["CN", "country.china"], ["US", "country.us"], ["GB", "country.uk"], ["IN", "country.india"], ["DE", "country.germany"], ["FR", "country.france"], ["MA", "country.morocco"], ["CA", "country.canada"], ["IR", "country.iran"]];
const PANELS = [["countries", "panel.countries"], ["institutions", "panel.institutions"], ["funders", "panel.funders"], ["fields", "panel.fields"]];

function useApi(url) {
  const { locale } = useLocale();
  const localeRef = useRef(locale);
  localeRef.current = locale;
  const [state, set] = useState({ loading: true });
  useEffect(() => {
    let live = true;
    set({ loading: true });
    fetch(url)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(apiErrorMessage((key) => translate(localeRef.current, key), data, r.status));
        return data;
      })
      .then((d) => live && set(d))
      .catch((e) => live && set({
        error: e instanceof TypeError
          ? translate(localeRef.current, "common.networkError")
          : e.message || translate(localeRef.current, "api.upstreamError"),
      }));
    return () => { live = false; };
  }, [url]);
  return state;
}

function Status({ s }) {
  const { t } = useLocale();
  if (s.loading) return <p className="muted">{t("common.loading")}</p>;
  if (s.error) return <p className="error">{s.error}</p>;
  return null;
}

function Panel({ by, titleKey, params }) {
  const { locale, t } = useLocale();
  const s = useApi(`/api/breakdown?by=${by}&${params}`);
  const rows = by === "countries" && s.rows
    ? s.rows.map((row) => ({ ...row, label: localizedCountryName(row.key, row.label, locale) }))
    : s.rows;
  return <section className="card"><h2>{t(titleKey)}</h2><Status s={s} />{rows && <Bars rows={rows} />}</section>;
}

export default function Dashboard() {
  const { locale, t } = useLocale();
  const [topic, setTopic] = useState("");
  const [cc, setCc] = useState("");
  const [applied, setApplied] = useState({ topic: "", cc: "" });
  const params = new URLSearchParams({ topic: applied.topic, country: applied.cc }).toString();
  const trends = useApi(`/api/trends?${params}`);
  const years = trends.years || [];
  const total = years.reduce((a, y) => a + y.total, 0);
  const first = years[0], last = years[years.length - 1];
  const numberFormat = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <>
      <h1>{t("dashboard.title")}</h1>
      <p className="muted">{t("dashboard.subtitle", { start: first?.year || "2015", end: last?.year || new Date().getUTCFullYear() })}</p>
      <form className="row" onSubmit={(e) => { e.preventDefault(); setApplied({ topic, cc }); }}>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={t("dashboard.topic")} aria-label={t("dashboard.topicLabel")} />
        <select value={cc} onChange={(e) => setCc(e.target.value)} aria-label={t("dashboard.countryLabel")}>{COUNTRIES.map(([v, key]) => <option key={v} value={v}>{t(key)}</option>)}</select>
        <button className="primary">{t("common.apply")}</button>
      </form>
      <Status s={trends} />
      {last && (
        <>
          <div className="tiles" style={{ marginTop: 14 }}>
            <div className="card"><span className="muted">{t("dashboard.total", { start: first.year, end: last.year })}</span><div className="big">{fmt(total, locale)}</div></div>
            <div className="card"><span className="muted">{t("dashboard.latest", { year: last.year })}</span><div className="big">{fmt(last.total, locale)}</div></div>
            <div className="card"><span className="muted">{t("dashboard.growth", { year: first.year })}</span><div className="big">×{numberFormat.format(last.total / Math.max(1, first.total))}</div></div>
          </div>
          <section className="card">
            <h2>{t("dashboard.chart")}</h2>
            <Columns data={years.map((y) => ({ label: y.year, value: y.total }))} />
            <details><summary>{t("dashboard.table")}</summary>
              <table><thead><tr><th>{t("dashboard.year")}</th><th>{t("dashboard.keywordSearch")}</th><th>{t("dashboard.withCategory")}</th></tr></thead>
                <tbody>{years.map((y) => <tr key={y.year}><td>{y.year}</td><td>{fmt(y.keywords, locale)}</td><td>{fmt(y.total, locale)}</td></tr>)}</tbody></table>
            </details>
          </section>
        </>
      )}
      <p className="muted">{t("dashboard.rankingNote")}</p>
      <div className="grid">{PANELS.map(([by, titleKey]) => <Panel key={by} by={by} titleKey={titleKey} params={params} />)}</div>
    </>
  );
}

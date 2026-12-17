"use client";
import { useState } from "react";
import { useLocale } from "./LocaleProvider.js";

export const fmt = (n, locale = "en") => Math.round(n).toLocaleString(locale === "fr" ? "fr-FR" : "en-US");

export function Columns({ data }) {
  const { locale, t } = useLocale();
  const [active, setActive] = useState(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const shown = active ?? data[data.length - 1];
  return (
    <>
      <p className="muted" aria-live="polite">{shown ? `${shown.label}: ${fmt(shown.value, locale)} ${t("common.articles")}` : ""}</p>
      <div className="columns">
        {data.map((d) => (
          <div key={d.label} role="img" aria-label={`${d.label}: ${fmt(d.value, locale)} ${t("common.articles")}`} tabIndex={0} title={`${d.label}: ${fmt(d.value, locale)}`} style={{ height: `${(100 * d.value) / max}%` }}
            onMouseEnter={() => setActive(d)} onFocus={() => setActive(d)} />
        ))}
      </div>
      <div className="axis">{data.map((d) => <span key={d.label}>{`'${d.label.slice(2)}`}</span>)}</div>
    </>
  );
}

export function Bars({ rows }) {
  const { locale, t } = useLocale();
  const max = Math.max(1, ...rows.map((r) => r.count));
  if (!rows.length) return <p className="muted">{t("common.noData")}</p>;
  return rows.map((r) => (
    <div className="bar" key={r.label}>
      <header><span>{r.label}</span><span>{fmt(r.count, locale)}</span></header>
      <div className="track"><i style={{ width: `${(100 * r.count) / max}%` }} /></div>
    </div>
  ));
}

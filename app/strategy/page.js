"use client";
import { useState } from "react";
import { ALL_TERMS } from "../../lib/data.js";
import { ratio, classify } from "../../lib/method.js";
import { useLocale } from "../../components/LocaleProvider.js";

export default function Strategy() {
  const { locale, t: translate } = useLocale();
  const [low, setLow] = useState(30);
  const [high, setHigh] = useState(70);
  const [search, setSearch] = useState("");
  const rows = ALL_TERMS.map((t) => ({ ...t, r: ratio(t), zone: classify(ratio(t), low, high) }));
  const count = (z) => rows.filter((t) => t.zone === z).length;
  const shown = rows.filter((t) => t.name.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.r - a.r);
  const ratioFormat = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const percentSuffix = locale === "fr" ? " %" : "%";

  return (
    <>
      <h1>{translate("strategy.title")}</h1>
      <p className="muted">{translate("strategy.intro", { count: ALL_TERMS.length })}</p>
      <div className="card row">
        <label>{translate("strategy.excludeAt", { value: low })} <input type="range" min="0" max="50" value={low} onChange={(e) => setLow(+e.target.value)} /></label>
        <label>{translate("strategy.includeAt", { value: high })} <input type="range" min="51" max="100" value={high} onChange={(e) => setHigh(+e.target.value)} /></label>
      </div>
      <div className="tiles">
        <div className="card"><span className="include">{translate("strategy.include")}</span><div className="big">{count("include")}</div></div>
        <div className="card"><span className="review">{translate("strategy.review")}</span><div className="big">{count("review")}</div></div>
        <div className="card"><span className="exclude">{translate("strategy.exclude")}</span><div className="big">{count("exclude")}</div></div>
      </div>
      <section className="card">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={translate("strategy.search")} aria-label={translate("strategy.search")} />
        <div className="scroll">
          <table>
            <thead><tr><th>{translate("strategy.keyword")}</th><th>{translate("strategy.ratio")}</th><th>{translate("strategy.customDecision")}</th><th>{translate("strategy.paperDecision")}</th></tr></thead>
            <tbody>{shown.map((term) => (
              <tr key={term.name}><td>{term.name}</td><td>{ratioFormat.format(term.r)}{percentSuffix}</td><td className={term.zone}>{translate(`strategy.${term.zone}`)}</td>
                <td>{translate(term.include ? "strategy.included" : "strategy.excluded")} ({translate("strategy.table", { number: term.table })})</td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

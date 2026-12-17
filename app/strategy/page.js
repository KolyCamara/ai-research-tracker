"use client";
import { useState } from "react";
import { ALL_TERMS } from "../../lib/data.js";
import { ratio, classify } from "../../lib/method.js";

const ZONE_LABELS = { include: "Inclure", review: "Vérifier", exclude: "Exclure" };

export default function Strategy() {
  const [low, setLow] = useState(30);
  const [high, setHigh] = useState(70);
  const [search, setSearch] = useState("");
  const rows = ALL_TERMS.map((t) => ({ ...t, r: ratio(t), zone: classify(ratio(t), low, high) }));
  const count = (z) => rows.filter((t) => t.zone === z).length;
  const shown = rows.filter((t) => t.name.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.r - a.r);

  return (
    <>
      <h1>Explorer les seuils de sélection</h1>
      <p className="muted">Les {ALL_TERMS.length} mots-clés candidats des tableaux 2 à 4. Les seuils ne font pas consensus : ajustez-les pour observer leur effet.</p>
      <div className="card row">
        <label>Exclure jusqu’à {low} % <input type="range" min="0" max="50" value={low} onChange={(e) => setLow(+e.target.value)} /></label>
        <label>Inclure à partir de {high} % <input type="range" min="51" max="100" value={high} onChange={(e) => setHigh(+e.target.value)} /></label>
      </div>
      <div className="tiles">
        <div className="card"><span className="include">À inclure</span><div className="big">{count("include")}</div></div>
        <div className="card"><span className="review">À vérifier</span><div className="big">{count("review")}</div></div>
        <div className="card"><span className="exclude">À exclure</span><div className="big">{count("exclude")}</div></div>
      </div>
      <section className="card">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un mot-clé" aria-label="Rechercher un mot-clé" />
        <div className="scroll">
          <table>
            <thead><tr><th>Mot-clé</th><th>Hit Ratio</th><th>Selon vos seuils</th><th>Décision de l’article</th></tr></thead>
            <tbody>{shown.map((t) => (
              <tr key={t.name}><td>{t.name}</td><td>{t.r.toFixed(1).replace(".", ",")} %</td><td className={t.zone}>{ZONE_LABELS[t.zone]}</td>
                <td>{t.include ? "Inclus" : "Exclu"} (tableau {t.table})</td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

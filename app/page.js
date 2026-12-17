"use client";
import { useEffect, useState } from "react";
import { Columns, Bars, fmt } from "../components/Charts.js";

const COUNTRIES = [["", "Tous les pays"], ["CN", "Chine"], ["US", "États-Unis"], ["GB", "Royaume-Uni"], ["IN", "Inde"], ["DE", "Allemagne"], ["FR", "France"], ["MA", "Maroc"], ["CA", "Canada"], ["IR", "Iran"]];
const PANELS = [["countries", "Principaux pays"], ["institutions", "Principaux établissements"], ["funders", "Principaux financeurs"], ["fields", "Domaines de recherche"]];

function useApi(url) {
  const [state, set] = useState({ loading: true });
  useEffect(() => {
    let live = true;
    set({ loading: true });
    fetch(url)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || `Erreur HTTP ${r.status}`);
        return data;
      })
      .then((d) => live && set(d))
      .catch((e) => live && set({ error: e.message || "Erreur réseau" }));
    return () => { live = false; };
  }, [url]);
  return state;
}

function Status({ s }) {
  if (s.loading) return <p className="muted">Chargement des données…</p>;
  if (s.error) return <p className="error">{s.error}</p>;
  return null;
}

function Panel({ by, title, params }) {
  const s = useApi(`/api/breakdown?by=${by}&${params}`);
  return <section className="card"><h2>{title}</h2><Status s={s} />{s.rows && <Bars rows={s.rows} />}</section>;
}

export default function Dashboard() {
  const [topic, setTopic] = useState("");
  const [cc, setCc] = useState("");
  const [applied, setApplied] = useState({ topic: "", cc: "" });
  const params = new URLSearchParams({ topic: applied.topic, country: applied.cc }).toString();
  const trends = useApi(`/api/trends?${params}`);
  const years = trends.years || [];
  const total = years.reduce((a, y) => a + y.total, 0);
  const first = years[0], last = years[years.length - 1];

  return (
    <>
      <h1>Comment évolue la recherche en intelligence artificielle ?</h1>
      <p className="muted">Articles de revues en anglais, de {first?.year || "2015"} à {last?.year || "l’année en cours"}. Les résultats sont mis en cache et l’année actuelle peut être incomplète.</p>
      <form className="row" onSubmit={(e) => { e.preventDefault(); setApplied({ topic, cc }); }}>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Filtrer par sujet, ex. éducation" aria-label="Sujet" />
        <select value={cc} onChange={(e) => setCc(e.target.value)} aria-label="Pays">{COUNTRIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="primary">Appliquer</button>
      </form>
      <Status s={trends} />
      {last && (
        <>
          <div className="tiles" style={{ marginTop: 14 }}>
            <div className="card"><span className="muted">Articles, {first.year}–{last.year}</span><div className="big">{fmt(total)}</div></div>
            <div className="card"><span className="muted">Articles en {last.year}</span><div className="big">{fmt(last.total)}</div></div>
            <div className="card"><span className="muted">Évolution depuis {first.year}</span><div className="big">×{(last.total / Math.max(1, first.total)).toFixed(1)}</div></div>
          </div>
          <section className="card">
            <h2>Articles par année (recherche par expression et catégorie IA)</h2>
            <Columns data={years.map((y) => ({ label: y.year, value: y.total }))} />
            <details><summary>Afficher le tableau</summary>
              <table><thead><tr><th>Année</th><th>Expression recherchée</th><th>Avec catégorie IA</th></tr></thead>
                <tbody>{years.map((y) => <tr key={y.year}><td>{y.year}</td><td>{fmt(y.keywords)}</td><td>{fmt(y.total)}</td></tr>)}</tbody></table>
            </details>
          </section>
        </>
      )}
      <p className="muted">Les classements utilisent le sujet choisi ou l’expression « artificial intelligence ». Les catégories d’affiliation peuvent se chevaucher.</p>
      <div className="grid">{PANELS.map(([by, title]) => <Panel key={by} by={by} title={title} params={params} />)}</div>
    </>
  );
}

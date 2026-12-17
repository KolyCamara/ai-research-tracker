"use client";
import { useState } from "react";
import { fmt } from "../../components/Charts.js";

const LABELS = { include: "À inclure directement (≥ 70 %)", exclude: "À exclure (≤ 30 %)", review: "Vérification manuelle (30–70 %)" };

export default function Lab() {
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
      if (!response.ok && !d.error) throw new Error(`Erreur HTTP ${response.status}`);
      if (d.error) throw new Error(d.error);
      return d;
    } catch (e) { setError(e.message); return null; } finally { setBusy(false); }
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

  return (
    <>
      <h1>Laboratoire du Hit Ratio</h1>
      <p className="muted">Évaluez un mot-clé candidat. Hit Ratio = |A∩B| / |B| : A est le noyau OpenAlex limité à cinq expressions, B correspond aux articles trouvés par votre terme. Ce calcul est une approximation, pas une reproduction exacte de l’étude.</p>
      <form className="row" onSubmit={compute}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Mot-clé candidat" />
        <button className="primary" disabled={busy}>{busy ? "Calcul en cours…" : "Calculer le Hit Ratio"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {hit && (
        <section className="card">
          <div className="big">{hit.ratio.toFixed(1)}%</div>
          <p><strong className={hit.verdict}>{LABELS[hit.verdict]}</strong></p>
          <p className="muted">B = {fmt(hit.b)} articles pour « {hit.term} »; {fmt(hit.ab)} sont également trouvés par le noyau limité.</p>
          {hit.verdict === "review" && !records.length && <button onClick={sample} disabled={busy}>Tirer 25 notices pour examen</button>}
        </section>
      )}
      {records.length > 0 && (
        <>
          <p><strong>{judged.length}/{records.length}</strong> évaluées, {relevant} pertinentes.
            {done && <> Résultat indicatif : <strong className={relevant > records.length / 2 ? "include" : "exclude"}>
              {relevant > records.length / 2 ? "Bruit faible : inclure" : "Bruit élevé : exclure"}</strong></>}</p>
          {records.map((r) => (
            <article className="card" key={r.id}>
              <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> <span className="muted">({r.year})</span>
              <p>{r.abstract || "Aucun résumé disponible."}</p>
              <div className="row">
                <button aria-pressed={marks[r.id] === true} className={marks[r.id] === true ? "primary" : ""} onClick={() => setMarks({ ...marks, [r.id]: true })}>Pertinent pour l’IA</button>
                <button aria-pressed={marks[r.id] === false} className={marks[r.id] === false ? "primary" : ""} onClick={() => setMarks({ ...marks, [r.id]: false })}>Non pertinent</button>
              </div>
            </article>
          ))}
        </>
      )}
    </>
  );
}

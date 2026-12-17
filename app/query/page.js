"use client";
import { useState } from "react";
import { EXPORTS } from "../../lib/export.js";

export default function Query() {
  const [db, setDb] = useState("Web of Science");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const text = EXPORTS[db]();
  async function copy() {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError("La copie automatique est indisponible. Sélectionnez et copiez la requête manuellement.");
    }
  }
  return (
    <>
      <h1>Générateur de requêtes</h1>
      <p className="muted">Choisissez une base pour afficher la stratégie. La ligne principale Web of Science est reprise du tableau 5; les autres sont des adaptations explicites des jokers et doivent être vérifiées avant une recherche formelle. Pour Scopus, adaptez la clause ASJC 1702 à votre syntaxe.</p>
      <div className="row">
        {Object.keys(EXPORTS).map((k) => <button key={k} className={k === db ? "primary" : ""} onClick={() => { setDb(k); setCopied(false); setCopyError(""); }}>{k}</button>)}
        <button onClick={copy}>{copied ? "Copié" : "Copier"}</button>
      </div>
      {copyError && <p className="error" role="status">{copyError}</p>}
      <p><textarea readOnly value={text} aria-label={`Requête ${db}`} /></p>
    </>
  );
}

"use client";
import { useState } from "react";
import { EXPORTS } from "../../lib/export.js";
import { useLocale } from "../../components/LocaleProvider.js";

export default function Query() {
  const { t } = useLocale();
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
      setCopyError(t("query.copyError"));
    }
  }
  return (
    <>
      <h1>{t("query.title")}</h1>
      <p className="muted">{t("query.description")}</p>
      <div className="row">
        {Object.keys(EXPORTS).map((k) => <button key={k} className={k === db ? "primary" : ""} onClick={() => { setDb(k); setCopied(false); setCopyError(""); }}>{k}</button>)}
        <button onClick={copy}>{copied ? t("query.copied") : t("query.copy")}</button>
      </div>
      {copyError && <p className="error" role="status">{copyError}</p>}
      <p><textarea readOnly value={text} aria-label={t("query.label", { database: db })} /></p>
    </>
  );
}

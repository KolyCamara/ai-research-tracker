"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle.js";
import LanguageToggle from "./LanguageToggle.js";
import { useLocale } from "./LocaleProvider.js";

const links = [
  ["/", "nav.dashboard"],
  ["/lab", "nav.lab"],
  ["/strategy", "nav.strategy"],
  ["/query", "nav.query"],
  ["/method", "nav.method"],
];

export default function SiteChrome({ children }) {
  const { t } = useLocale();

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="AI Research Tracker">
            <span className="brand-mark" aria-hidden="true">AI</span>
            <span>
              <strong>AI Research Tracker</strong>
              <small>{t("brand.tagline")}</small>
            </span>
          </Link>
          <nav aria-label={t("nav.label")}>
            {links.map(([href, key]) => <Link key={href} href={href}>{t(key)}</Link>)}
          </nav>
          <div className="header-actions">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>AI Research Tracker</strong>
            <p>{t("footer.summary")}</p>
          </div>
          <div className="footer-links">
            <span>{t("footer.method")}</span>
            <a href="https://doi.org/10.1007/s11192-021-03868-4">Liu, Shapira &amp; Yue (2021)</a>
            <span>{t("footer.data")}</span>
            <a href="https://openalex.org">OpenAlex</a>
          </div>
          <p className="footer-note">{t("footer.note")}</p>
        </div>
      </footer>
    </>
  );
}

import Link from "next/link";
import Script from "next/script";
import ThemeToggle from "../components/ThemeToggle.js";
import "./globals.css";

export const metadata = {
  title: "AI Research Tracker",
  description: "Suivez l’évolution de la recherche en intelligence artificielle à partir des données OpenAlex.",
};

const links = [["/", "Tableau de bord"], ["/lab", "Laboratoire"], ["/strategy", "Stratégie"], ["/query", "Requêtes"], ["/method", "Méthode"]];

export default function Layout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label="AI Research Tracker — Accueil">
              <span className="brand-mark" aria-hidden="true">AI</span>
              <span>
                <strong>AI Research Tracker</strong>
                <small>Veille scientifique</small>
              </span>
            </Link>
            <nav aria-label="Navigation principale">
              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div>
              <strong>AI Research Tracker</strong>
              <p>Explorez les données de recherche avec une méthode bibliométrique documentée.</p>
            </div>
            <div className="footer-links">
              <span>Méthode</span>
              <a href="https://doi.org/10.1007/s11192-021-03868-4">Liu, Shapira &amp; Yue (2021)</a>
              <span>Données</span>
              <a href="https://openalex.org">OpenAlex</a>
            </div>
            <p className="footer-note">Données OpenAlex (CC0). Les résultats diffèrent de l’étude originale, fondée sur Web of Science.</p>
          </div>
        </footer>
        <Script
          id="theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("ai-research-tracker-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}` }}
        />
      </body>
    </html>
  );
}

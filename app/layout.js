import Script from "next/script";
import { LocaleProvider } from "../components/LocaleProvider.js";
import SiteChrome from "../components/SiteChrome.js";
import "./globals.css";

export const metadata = {
  title: "AI Research Tracker",
  description: "Track artificial intelligence research using live OpenAlex data and transparent bibliometric methods.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LocaleProvider>
          <SiteChrome>{children}</SiteChrome>
        </LocaleProvider>
        <Script
          id="preferences-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("ai-research-tracker-theme");var l=localStorage.getItem("ai-research-tracker-language");document.documentElement.dataset.theme=t==="dark"?"dark":"light";document.documentElement.lang=l==="fr"?"fr":"en"}catch(e){document.documentElement.dataset.theme="light";document.documentElement.lang="en"}` }}
        />
      </body>
    </html>
  );
}

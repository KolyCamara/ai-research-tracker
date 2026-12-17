"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "../lib/i18n.js";

const STORAGE_KEY = "ai-research-tracker-language";
const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    let saved = "en";
    try {
      saved = window.localStorage.getItem(STORAGE_KEY) || "en";
    } catch {
      saved = "en";
    }
    const initial = saved === "fr" ? "fr" : "en";
    setLocale(initial);
    document.documentElement.lang = initial;
  }, []);

  function toggleLocale() {
    const next = locale === "en" ? "fr" : "en";
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      return;
    }
  }

  const value = useMemo(() => ({
    locale,
    t: (key, values) => translate(locale, key, values),
    toggleLocale,
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}

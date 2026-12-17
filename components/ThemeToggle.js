"use client";

import { useEffect, useState } from "react";
import { useLocale } from "./LocaleProvider.js";

const STORAGE_KEY = "ai-research-tracker-theme";

export default function ThemeToggle() {
  const { t } = useLocale();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={t(theme === "light" ? "theme.toDark" : "theme.toLight")}
      title={t(theme === "light" ? "theme.toDark" : "theme.toLight")}
    >
      <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
      <span>{t(theme === "light" ? "theme.dark" : "theme.light")}</span>
    </button>
  );
}

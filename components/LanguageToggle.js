"use client";

import { useLocale } from "./LocaleProvider.js";

export default function LanguageToggle() {
  const { t, toggleLocale } = useLocale();

  return (
    <button
      className="language-toggle"
      type="button"
      onClick={toggleLocale}
      aria-label={t("language.aria")}
      title={t("language.aria")}
    >
      {t("language.switch")}
    </button>
  );
}

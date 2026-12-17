"use client";

import { useLocale } from "../../components/LocaleProvider.js";
import { BOUNDED_CORE_TERMS, audit } from "../../lib/method.js";
import { START_YEAR, CURRENT_YEAR } from "../../lib/period.js";

export default function Method() {
  const { t } = useLocale();
  const dataAudit = audit();
  const period = { start: START_YEAR, end: CURRENT_YEAR };
  const comparison = { ...period, count: BOUNDED_CORE_TERMS.length, terms: BOUNDED_CORE_TERMS.join(", ") };

  return (
    <>
      <h1>{t("method.title")}</h1>
      <section className="card">
        <h2>{t("method.reference")}</h2>
        <ol>
          <li>{t("method.step1")}</li>
          <li>{t("method.step2")}</li>
          <li>{t("method.step3")}</li>
          <li>{t("method.step4")}</li>
        </ol>
      </section>
      <section className="card">
        <h2>{t("method.reported")}</h2>
        <ul>
          <li>{t("method.reported1")}</li>
          <li>{t("method.reported2")}</li>
        </ul>
      </section>
      <section className="card">
        <h2>{t("method.appCalc")}</h2>
        <ul>
          <li>{t("method.calc1")}</li>
          <li>{t("method.calc2", comparison)}</li>
          <li>{t("method.calc3")}</li>
          <li>{t("method.calc4")}</li>
          <li>{t("method.calc5")}</li>
        </ul>
      </section>
      <section className="card">
        <h2>{t("method.audit")}</h2>
        <ul>
          <li>{t("method.audit1", { t2: dataAudit.table2, t3: dataAudit.table3, t4: dataAudit.table4, total: dataAudit.total })}</li>
          <li>{t("method.audit2", { included: dataAudit.table3Included })}</li>
          <li>{t("method.audit3")}</li>
          <li>{t("method.audit4")}</li>
        </ul>
      </section>
      <section className="card">
        <h2>{t("method.limits")}</h2>
        <ul>
          <li>{t("method.limit1")}</li>
          <li>{t("method.limit2")}</li>
          <li>{t("method.limit3")}</li>
          <li>{t("method.limit4")}</li>
          <li>{t("method.limit5")}</li>
        </ul>
      </section>
    </>
  );
}

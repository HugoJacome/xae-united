import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, WhatsappLogo } from "@phosphor-icons/react";
import { campuses, gear, money, planPrice, plans, whatsappHref } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";
import { useAcademy } from "../state.jsx";

export default function Shop() {
  const { t, lang } = useI18n();
  const { addItem } = useAcademy();
  const [campusId, setCampusId] = useState("stamford");
  const [added, setAdded] = useState("");
  const campus = campuses.find((item) => item.id === campusId) || campuses[0];

  function add(item) {
    addItem(item);
    setAdded(item.id);
    window.setTimeout(() => setAdded((current) => (current === item.id ? "" : current)), 1400);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{t("shopTitle")}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{t("shopLead")}</p>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">{t("memberships")}</h2>
      <label className="mt-5 block max-w-xs text-sm font-medium">
        {t("chooseCampus")}
        <select
          value={campusId}
          onChange={(event) => setCampusId(event.target.value)}
          className="mt-1.5 block w-full rounded-xl bg-paper px-3.5 py-3 text-base text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-navy"
        >
          {campuses.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-3 max-w-xl text-sm text-muted">{t("planBNote")}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {plans.map((plan) => {
          const price = planPrice(plan, campusId);
          const lineId = plan.prices ? `${plan.id}-${campus.id}` : plan.id;
          return (
          <article
            key={plan.id}
            className={`rounded-[1.25rem] p-6 md:p-8 ${plan.featured ? "bg-navy text-white" : "bg-card ring-1 ring-line"}`}
          >
            <h3 className="text-lg font-semibold">{tx(plan.name, lang)}</h3>
            <p className={`mt-3 text-5xl font-semibold tracking-tight ${plan.featured ? "text-white" : "text-ink"}`}>{money(price)}</p>
            <ul className="mt-5 space-y-2">
              {plan.points.map((point) => (
                <li key={point.en} className="flex items-start gap-2 text-sm leading-relaxed">
                  <Check size={16} weight="bold" className={plan.featured ? "mt-0.5 text-white" : "mt-0.5 text-ember"} aria-hidden="true" />
                  <span className={plan.featured ? "text-white/85" : "text-muted"}>{tx(point, lang)}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() =>
                add({
                  id: lineId,
                  price,
                  name: plan.prices
                    ? { en: `${tx(plan.name, "en")} · ${campus.name}`, es: `${tx(plan.name, "es")} · ${campus.name}` }
                    : plan.name,
                })
              }
              className={`mt-6 rounded-full px-5 py-3 text-sm font-semibold transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${plan.featured ? "bg-white text-[#12243c]" : "bg-ember text-black hover:bg-[#b83b0d]"}`}
            >
              {added === lineId ? t("added") : t("add")}
            </button>
          </article>
          );
        })}
      </div>

      <section className="mt-14 rounded-[1.25rem] bg-card p-6 ring-1 ring-line md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight">{t("tuitionTitle")}</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{t("tuitionLead")}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="block text-sm font-medium">
            {t("chooseCampus")}
            <select
              value={campusId}
              onChange={(event) => setCampusId(event.target.value)}
              className="mt-1.5 block w-full min-w-56 rounded-xl bg-paper px-3.5 py-3 text-base text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-navy sm:w-auto"
            >
              {campuses.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {money(item.fee)}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() =>
              add({
                id: `tuition-${campus.id}`,
                price: campus.fee,
                name: {
                  en: `${campus.name} monthly tuition`,
                  es: `Pensión mensual ${campus.name}`,
                },
              })
            }
            className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
          >
            {added === `tuition-${campus.id}` ? t("added") : t("addTuition")}
          </button>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{t("gearTitle")}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{t("gearLead")}</p>
          </div>
          <Link to="/checkout" className="text-sm font-semibold text-ink underline decoration-sky/40 underline-offset-4">
            {t("checkoutTitle")}
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gear.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-[1.25rem] bg-card ring-1 ring-line">
              <div className="grid h-56 place-items-center bg-white/10">
                <img src={item.image} alt={tx(item.name, lang)} className="max-h-52 max-w-full object-contain" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{tx(item.name, lang)}</h3>
                <p className="mt-1 text-sm text-muted">{t("askPrice")}</p>
                <a
                  href={`${whatsappHref}?text=${encodeURIComponent(tx(item.name, lang))}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink"
                >
                  <WhatsappLogo size={16} weight="light" aria-hidden="true" />
                  {t("askTen")}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

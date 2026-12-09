import { stages } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";

function Stage({ stage, lang, alt }) {
  return (
    <article className="overflow-hidden rounded-[1.25rem] bg-card shadow-[0_24px_50px_-36px_rgba(18,40,70,0.5)] ring-1 ring-white/10">
      <img src={stage.image} alt={alt} className="h-auto w-full bg-paper object-contain" />
      <div className="p-6">
        <p className="text-sm font-semibold text-ember">{stage.ages}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{tx(stage.title, lang)}</h2>
        <p className="mt-1 text-sm font-medium text-ink">{tx(stage.kicker, lang)}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{tx(stage.text, lang)}</p>
      </div>
    </article>
  );
}

export default function Pathways() {
  const { t, lang } = useI18n();
  const [first, second, third, fourth, fifth] = stages;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">{t("pathwaysTitle")}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{t("pathwaysLead")}</p>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
        <div className="md:col-span-4">
          <Stage stage={first} lang={lang} alt={t("stageAlt")} />
        </div>
        <div className="md:col-span-2">
          <Stage stage={second} lang={lang} alt={t("stageAlt")} />
        </div>
        <div className="md:col-span-2">
          <Stage stage={third} lang={lang} alt={t("stageAlt")} />
        </div>
        <div className="md:col-span-4">
          <Stage stage={fourth} lang={lang} alt={t("stageAlt")} />
        </div>
        <article className="overflow-hidden rounded-[1.25rem] bg-navy text-white md:col-span-6 md:grid md:grid-cols-2">
          <img src={fifth.image} alt={t("stageAlt")} className="h-auto w-full bg-paper object-contain" />
          <div className="p-7 md:p-10">
            <p className="text-sm font-semibold text-[#f0b79a]">{fifth.ages}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{tx(fifth.title, lang)}</h2>
            <p className="mt-2 font-medium text-white/80">{tx(fifth.kicker, lang)}</p>
            <p className="mt-4 max-w-md leading-relaxed text-white/80">{tx(fifth.text, lang)}</p>
          </div>
        </article>
      </div>
    </div>
  );
}

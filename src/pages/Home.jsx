import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FacebookLogo, InstagramLogo, TiktokLogo, WhatsappLogo } from "@phosphor-icons/react";
import { campuses, media, money, pillars, practices, socials, values, whatsappHref } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";

const ease = "duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]";

function HeroFrame() {
  const { t } = useI18n();
  const slides = [
    [media("hero-1.jpg"), t("heroAlt1")],
    [media("hero-2.jpg"), t("heroAlt2")],
    [media("hero-3.jpg"), t("heroAlt3")],
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="rounded-[1.4rem] bg-card p-1.5 shadow-[0_30px_70px_-36px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
      <div className="relative h-[46dvh] min-h-[280px] max-h-[560px] overflow-hidden rounded-[1.15rem] border-l-4 border-ember bg-paper lg:h-[62dvh]">
        {slides.map(([src, alt], slide) => (
          <img
            key={src}
            src={src}
            alt={slide === index ? alt : ""}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[1100ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${slide === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute bottom-3 left-3 flex gap-1.5 rounded-full bg-black/50 px-2.5 py-2">
          {slides.map((_, slide) => (
            <button
              key={slide}
              type="button"
              aria-label={`${t("photoN")} ${slide + 1}`}
              aria-pressed={slide === index}
              onClick={() => setIndex(slide)}
              className={`h-1.5 rounded-full transition-all ${ease} ${slide === index ? "w-7 bg-white" : "w-2.5 bg-white/45"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const followIcons = {
  facebook: FacebookLogo,
  whatsapp: WhatsappLogo,
  instagram: InstagramLogo,
  tiktok: TiktokLogo,
};

const followTones = {
  facebook: "bg-[#1877F2] text-white",
  whatsapp: "bg-[#25D366] text-[#06210f]",
  instagram: "bg-[linear-gradient(145deg,#7b2cbf_0%,#e1306c_46%,#f77737_78%,#fcb045_100%)] text-white",
  tiktok: "bg-black text-white ring-1 ring-white/15",
};

function Follow() {
  const { t } = useI18n();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <h2 className="text-center text-3xl font-semibold uppercase tracking-[0.22em] text-ink sm:text-4xl">{t("followTitle")}</h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((item) => {
          const Icon = followIcons[item.id];
          return (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.handle === item.name ? `${t("followName")}, ${item.name}` : `${item.name}, ${item.handle}`}
                className={`flex min-h-48 flex-col justify-between rounded-2xl p-5 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.65)] transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 ${followTones[item.id]}`}
              >
                <Icon size={34} weight="fill" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-medium">{t("followName")}</span>
                  <span className="mt-0.5 block text-sm">{item.handle}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Sessions({ campus, season, lang }) {
  const items = campus[season];
  if (!items.length) return <p className="text-sm text-muted">{season === "winter" ? campus.winterWhere.en && "—" : "—"}</p>;
  return (
    <ul className="space-y-1.5">
      {items.map((item, index) => (
        <li key={index} className="text-sm leading-relaxed text-ink md:text-base">
          <span className="font-medium">{tx(item.days, lang)}</span>
          <span className="text-muted"> · {item.time}</span>
          {item.who ? <span className="text-muted"> · {tx(item.who, lang)}</span> : null}
          {item.where ? <span className="block text-sm text-muted">{tx(item.where, lang)}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const { t, lang } = useI18n();
  const winterNow = [10, 11, 0, 1].includes(new Date().getMonth());
  const [season, setSeason] = useState(winterNow ? "winter" : "outdoor");

  return (
    <>
      <section className="mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-8 px-4 pb-8 pt-24 md:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky">{t("heroEyebrow")}</p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-ember">{t("footerTag")}</p>
          <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {t("heroTitleA")}
            <span className="mt-1 block italic text-ember">{t("heroTitleB")}</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{t("heroSub")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/enroll"
              className="inline-flex items-center rounded-md bg-ember px-5 py-3 text-sm font-semibold text-black transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
            >
              {t("enroll")}
            </Link>
            <Link
              to="/pathways"
              className="rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/10 active:scale-[0.98]"
            >
              {t("viewPathways")}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <HeroFrame />
        </div>
      </section>

      <section className="bg-ember text-black">
        <ul className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {[t("factAges"), t("factCampuses"), t("factPlace")].map((fact) => (
            <li key={fact} className="px-5 py-4 text-center text-sm font-bold uppercase tracking-[0.14em]">
              {fact}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky">{t("methodEyebrow")}</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{t("methodTitle")}</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{t("methodLead")}</p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((item) => (
            <li key={item.title.en} className="rounded-2xl bg-card px-4 py-5 ring-1 ring-white/10">
              <h3 className="text-base font-semibold text-ember">{tx(item.title, lang)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tx(item.text, lang)}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {practices.map((item) => (
            <li key={item.title.en} className="rounded-2xl border border-white/10 px-5 py-4">
              <h3 className="text-base font-semibold">{tx(item.title, lang)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{tx(item.text, lang)}</p>
            </li>
          ))}
        </ul>
        <Link to="/pathways" className="mt-6 inline-flex text-sm font-semibold text-ember underline decoration-ember/40 underline-offset-4">
          {t("viewPathways")}
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 md:px-6 md:py-28">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-4xl font-semibold tracking-tight">{t("hoursTitle")}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {t("hoursLead")}{" "}
              <Link to="/campuses" className="font-semibold text-ink underline decoration-sky/40 underline-offset-4">
                {t("campuses")}
              </Link>
            </p>
          </div>
          <div className="inline-flex w-fit rounded-full bg-card p-1 ring-1 ring-line" role="group" aria-label={t("hoursTitle")}>
            {[
              ["winter", t("hoursWinter")],
              ["outdoor", t("hoursOutdoor")],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={season === id}
                onClick={() => setSeason(id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${season === id ? "bg-ember text-black" : "text-muted"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm font-medium text-sky">{season === "winter" ? t("hoursWinterNote") : t("hoursOutdoorNote")}</p>
        <ul className="mt-4 divide-y divide-line">
          {campuses.map((campus) => (
            <li key={campus.id} className="grid gap-3 py-6 md:grid-cols-12 md:items-start">
              <Link to={`/campuses#${campus.id}`} className="text-2xl font-semibold tracking-tight md:col-span-3">
                {campus.name}
              </Link>
              <div className="md:col-span-6">
                {campus.pending ? (
                  <p className="text-sm text-muted">{t("onRequest")}</p>
                ) : (
                  <>
                    <p className="mb-2 text-sm text-muted">{tx(season === "winter" ? campus.winterWhere : campus.outdoorWhere, lang)}</p>
                    <Sessions campus={campus} season={season} lang={lang} />
                  </>
                )}
              </div>
              <p className="text-lg font-semibold md:col-span-3 md:text-right">
                {money(campus.fee)}
                <span className="text-sm font-medium text-muted">{t("perMonth")}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2 md:px-6">
        <article className="rounded-[1.25rem] bg-card px-7 py-10 md:px-10 md:py-14">
          <h2 className="text-3xl font-semibold tracking-tight">{t("brandTitle")}</h2>
          <p className="mt-5 max-w-xl text-lg leading-snug text-ink">{t("brandBody")}</p>
        </article>
        <article className="rounded-[1.25rem] bg-navy px-7 py-10 text-white md:px-10 md:py-14">
          <h2 className="text-3xl font-semibold tracking-tight">{t("visionTitle")}</h2>
          <p className="mt-5 max-w-xl text-lg leading-snug text-white/90">{t("visionBody")}</p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">{t("valuesTitle")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((item) => (
            <li key={item.title.en} className="rounded-[1.15rem] bg-card px-5 py-6 ring-1 ring-line">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-sky">{tx(item.title, lang)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{tx(item.text, lang)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <img src={media("xavier.jpg")} alt="" className="absolute inset-4 scale-105 rounded-[1.5rem] opacity-70 blur-2xl" />
            <img src={media("xavier.jpg")} alt={t("coachAlt")} className="relative w-full rounded-[1.25rem] object-contain shadow-[0_24px_50px_-32px_rgba(18,40,70,0.55)]" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <h2 className="text-4xl font-semibold tracking-tight">Xavier Aguirre S.</h2>
          <p className="mt-2 text-base font-medium text-sky">{t("coachRole")}</p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-ember">{t("coachLicense")}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{t("coachBody")}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{t("coachTen")}</p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-sky/40 underline-offset-4"
          >
            <WhatsappLogo size={18} weight="light" aria-hidden="true" />
            {t("askTen")}
          </a>
        </div>
      </section>

      <Follow />

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[1.25rem] bg-card px-7 py-10 ring-1 ring-line md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{t("closeTitle")}</h2>
            <p className="mt-2 text-muted">{t("closeBody")}</p>
          </div>
          <Link
            to="/enroll"
            className="inline-flex items-center rounded-md bg-ember px-5 py-3 text-sm font-semibold text-black transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
          >
            {t("enroll")}
          </Link>
        </div>
      </section>
    </>
  );
}

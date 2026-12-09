import { MapPin } from "@phosphor-icons/react";
import { campuses, media, money } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";

const campusPhotos = [
  [media("hero-3.jpg"), "object-[center_20%]"],
  [media("hero-2.jpg"), "object-[center_14%]"],
  [media("stage-1.jpg"), "object-[center_72%]"],
  [media("stage-4.jpg"), "object-[center_40%]"],
  [media("stage-2.jpg"), "object-[center_28%]"],
];

function Block({ title, where, items, map, lang, onRequest, mapLabel }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-sky">{title}</h3>
      <p className="mt-2 font-medium">{where}</p>
      {items.length ? (
        <ul className="mt-3 space-y-2">
          {items.map((item, index) => (
            <li key={index} className="text-sm leading-relaxed">
              <span className="font-medium">{tx(item.days, lang)}</span>
              <span className="text-muted"> · {item.time}</span>
              {item.who ? <span className="block text-muted">{tx(item.who, lang)}</span> : null}
              {item.where ? <span className="block text-muted">{tx(item.where, lang)}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">{onRequest}</p>
      )}
      {map ? (
        <a href={map} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-sky/30 underline-offset-4">
          <MapPin size={16} weight="light" aria-hidden="true" />
          {mapLabel}
        </a>
      ) : null}
    </div>
  );
}

export default function Campuses() {
  const { t, lang } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">{t("campusTitle")}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{t("campusLead")}</p>

      <div className="mt-12 space-y-5">
        {campuses.map((campus, index) => {
          const [photo, focus] = campusPhotos[index] || campusPhotos[0];
          const imageRight = index % 2 === 1;
          return (
            <section id={campus.id} key={campus.id} className="scroll-mt-28 overflow-hidden rounded-[1.25rem] bg-card ring-1 ring-white/10">
              <div className="grid items-start md:grid-cols-2">
                <img
                  src={photo}
                  alt={t("stageAlt")}
                  className={`h-72 w-full object-cover sm:h-80 md:h-[28rem] ${focus} ${imageRight ? "md:order-2" : ""}`}
                />
                <div className={`px-6 py-8 md:px-8 ${imageRight ? "md:order-1" : ""}`}>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 className="text-3xl font-semibold tracking-tight">{campus.name}</h2>
                    <p className="text-xl font-semibold">
                      {money(campus.fee)}
                      <span className="text-sm font-medium text-muted">{t("perMonth")}</span>
                    </p>
                  </div>
                  {campus.pending ? <p className="mt-4 max-w-xl text-muted">{t("norwalkNote")}</p> : null}
                  <div className="mt-6 grid gap-8 sm:grid-cols-2">
                    <Block
                      title={t("winterLabel")}
                      where={tx(campus.winterWhere, lang)}
                      items={campus.winter}
                      map={campus.mapsWinter}
                      lang={lang}
                      onRequest={t("onRequest")}
                      mapLabel={t("map")}
                    />
                    <Block
                      title={t("outdoorLabel")}
                      where={tx(campus.outdoorWhere, lang)}
                      items={campus.outdoor}
                      map={campus.mapsOutdoor}
                      lang={lang}
                      onRequest={t("onRequest")}
                      mapLabel={t("map")}
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

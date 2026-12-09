import { campuses, categoryForAge, formatDob, media } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";

function bars(code) {
  const bits = [];
  for (const char of code) {
    const value = char.charCodeAt(0);
    for (let index = 0; index < 7; index += 1) bits.push((value >> index) & 1);
  }
  return bits;
}

export default function Carnet({ player }) {
  const { t, lang } = useI18n();
  const campus = campuses.find((item) => item.id === player.campus);
  const band = categoryForAge(player.age);
  const initials = player.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="rounded-[1.6rem] bg-white p-2 text-[#12243c] shadow-[0_30px_60px_-36px_rgba(0,0,0,0.65)] ring-1 ring-white/20">
      <div className="overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#e5f1fb] via-white to-[#fff1e8] p-5 text-[#12243c] md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={media("logo-oficial.png")} alt="" className="h-20 w-auto max-w-none object-contain" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#12243c]">{t("cardKicker")}</p>
              <p className="text-lg font-semibold tracking-tight">XAE United</p>
            </div>
          </div>
          <p className="text-right text-xs font-semibold text-[#12243c]">3–18</p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-[9.5rem_1fr] sm:items-center">
          <div className="mx-auto h-36 w-32 overflow-hidden rounded-2xl bg-navy/10 ring-1 ring-white">
            {player.photo ? (
              <img src={player.photo} alt={player.fullName} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-2xl font-semibold text-navy">{initials}</div>
            )}
          </div>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="text-[#4d627c]">{t("playerCode")}</dt>
              <dd className="text-base font-semibold tracking-wide text-[#12243c]">{player.code}</dd>
            </div>
            <div>
              <dt className="text-[#4d627c]">{t("fullName")}</dt>
              <dd className="text-lg font-semibold uppercase tracking-wide">{player.fullName}</dd>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-[#4d627c]">{t("dob")}</dt>
                <dd className="font-medium">{formatDob(player.dob, lang)}</dd>
              </div>
              <div>
                <dt className="text-[#4d627c]">{t("age")}</dt>
                <dd className="font-medium">
                  {player.age} {t("years")}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-[#4d627c]">{t("category")}</dt>
                <dd className="font-medium">{band ? tx(band[2], lang) : "—"}</dd>
              </div>
              <div>
                <dt className="text-[#4d627c]">{t("campusLabel")}</dt>
                <dd className="font-medium">{campus ? campus.name : "—"}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="mt-6 border-t border-navy/10 pt-4">
          <div className="flex h-12 items-end gap-px" aria-hidden="true">
            {bars(player.code).map((bit, index) => (
              <span key={index} className={bit ? "h-10 w-[2px] bg-navy" : "h-10 w-px bg-transparent"} />
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-semibold tracking-[0.28em] text-navy">{player.code}</p>
        </div>
      </div>
    </article>
  );
}

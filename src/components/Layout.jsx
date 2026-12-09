import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { FacebookLogo, InstagramLogo, List, ShoppingBag, TiktokLogo, User, WhatsappLogo, X } from "@phosphor-icons/react";
import { media, phoneDisplay, phoneHref, socials, whatsappHref } from "../content.js";
import { useI18n } from "../i18n.jsx";
import { useAcademy } from "../state.jsx";

const ease = "duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]";

const socialIcons = {
  instagram: InstagramLogo,
  tiktok: TiktokLogo,
  facebook: FacebookLogo,
};

function SocialLinks({ compact = false, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socials.map((item) => {
        const Icon = socialIcons[item.id];
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.name}
            className={
              compact
                ? "grid h-9 w-9 place-items-center rounded-md text-sky hover:bg-white/10 hover:text-white"
                : "grid h-9 w-9 place-items-center rounded-full text-sky ring-1 ring-sky/40 transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-ember hover:text-white hover:ring-ember"
            }
          >
            <Icon size={18} weight="fill" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function EnrollLink() {
  const { t } = useI18n();
  return (
    <Link
      to="/shop"
      className={`inline-flex items-center rounded-md bg-ember px-4 py-2 text-sm font-semibold text-white transition ${ease} hover:bg-[#b83b0d] active:scale-[0.98]`}
    >
      {t("enroll")}
    </Link>
  );
}

export default function Layout() {
  const { t, lang, setLang } = useI18n();
  const { cart } = useAcademy();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const count = cart.reduce((sum, line) => sum + line.qty, 0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    ["/", t("home"), true],
    ["/pathways", t("pathways"), false],
    ["/campuses", t("campuses"), false],
    ["/shop", t("shop"), false],
  ];

  return (
    <div className="relative min-h-[100dvh]">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-[#f15a24] opacity-20 blur-3xl" />
        <div className="absolute right-[-8rem] top-[40%] h-[26rem] w-[26rem] rounded-full bg-[#1d4e89] opacity-30 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-1/3 h-[20rem] w-[20rem] rounded-full bg-[#f15a24] opacity-10 blur-3xl" />
      </div>

      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#07111e]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img src={media("logo-mark.png")} alt="" className="h-11 w-auto max-w-none shrink-0 object-contain" />
            <span className="hidden leading-none sm:block">
              <span className="block text-[13px] font-semibold tracking-[0.12em]">XAE UNITED</span>
              <span className="mt-1 block text-[10px] font-medium tracking-[0.18em] text-sky">SOCCER ACADEMY</span>
            </span>
          </Link>

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map(([to, label, end]) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium transition ${ease} ${isActive ? "text-ember" : "text-white/75 hover:text-white"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <SocialLinks compact className="mr-1 hidden lg:flex" />
            <div className="mr-1 hidden items-center gap-1 text-xs font-semibold sm:flex" role="group" aria-label="Language">
              {["en", "es"].map((code, index) => (
                <span key={code} className="flex items-center gap-1">
                  {index === 1 ? <span className="text-white/30">/</span> : null}
                  <button
                    type="button"
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    className={`uppercase tracking-wide ${lang === code ? "text-white" : "text-white/45 hover:text-white"}`}
                  >
                    {code}
                  </button>
                </span>
              ))}
            </div>
            <Link to="/account" aria-label={t("account")} className="grid h-10 w-10 place-items-center rounded-md text-white/80 hover:bg-white/10 hover:text-white">
              <User size={20} weight="light" />
            </Link>
            <Link to="/checkout" aria-label={t("bag")} className="relative grid h-10 w-10 place-items-center rounded-md text-white/80 hover:bg-white/10 hover:text-white">
              <ShoppingBag size={20} weight="light" />
              {count > 0 ? (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ember px-1 text-[10px] font-semibold text-white">
                  {count}
                </span>
              ) : null}
            </Link>
            <EnrollLink />
            <button
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-md text-white lg:hidden"
              aria-expanded={open}
              aria-label={open ? t("close") : t("menu")}
              onClick={() => setOpen((value) => !value)}
            >
              <List size={22} weight="light" className={`absolute transition ${ease} ${open ? "scale-75 opacity-0" : "opacity-100"}`} />
              <X size={22} weight="light" className={`absolute transition ${ease} ${open ? "opacity-100" : "scale-75 opacity-0"}`} />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-20 bg-[#07111e]/95 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-end gap-2 px-6 pb-12 pt-24">
            {links.map(([to, label, end]) => (
              <NavLink key={to} to={to} end={end} className="text-4xl font-semibold tracking-tight text-white">
                {label}
              </NavLink>
            ))}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <SocialLinks />
              <EnrollLink />
              <div className="flex items-center gap-2 text-sm font-semibold" role="group" aria-label="Language">
                {["en", "es"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    className={`uppercase ${lang === code ? "text-ember" : "text-white/50"}`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      ) : null}

      <Outlet />

      <footer className="mt-16 border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
          <div>
            <div className="flex items-center gap-3">
              <img src={media("logo-mark.png")} alt="" className="h-16 w-auto max-w-none shrink-0 object-contain" />
              <div>
                <p className="font-semibold tracking-[0.08em]">XAE UNITED</p>
                <p className="text-sm text-sky/80">{t("footerTag")}</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ember">{t("social")}</p>
            <div className="mt-3">
              <SocialLinks />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">{t("explore")}</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-white/80">
              <Link to="/" className="w-fit hover:text-white">{t("home")}</Link>
              <Link to="/pathways" className="w-fit hover:text-white">{t("pathways")}</Link>
              <Link to="/campuses" className="w-fit hover:text-white">{t("campuses")}</Link>
              <Link to="/shop" className="w-fit hover:text-white">{t("shop")}</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">{t("contact")}</p>
            <a href={phoneHref} className="mt-3 block text-sm text-white/80 hover:text-white">{phoneDisplay}</a>
            <a href={whatsappHref} className="mt-2 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white" target="_blank" rel="noreferrer">
              <WhatsappLogo size={16} weight="light" aria-hidden="true" />
              WhatsApp
            </a>
            <p className="mt-3 text-sm text-white/50">Connecticut, United States</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

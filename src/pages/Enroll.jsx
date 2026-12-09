import { Link } from "react-router-dom";
import { Registration } from "./Account.jsx";
import { useI18n } from "../i18n.jsx";
import { useAcademy } from "../state.jsx";
import Carnet from "../components/Carnet.jsx";

export default function Enroll() {
  const { t } = useI18n();
  const { user } = useAcademy();

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-28 md:px-6 md:pt-32">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky">{t("enroll")}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{t("formTitle")}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{t("enrollLead")}</p>
      <p className="mt-2 text-sm text-muted">
        <Link to="/shop" className="font-semibold text-ink underline decoration-sky/40 underline-offset-4">
          {t("enrollShop")}
        </Link>
      </p>
      <div className="mt-8 grid gap-10">
        {user?.player ? <Carnet player={user.player} /> : null}
        <Registration />
      </div>
    </div>
  );
}

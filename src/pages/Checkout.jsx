import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { money } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";
import { useAcademy } from "../state.jsx";
import LoginPanel from "../components/LoginPanel.jsx";

const inputClass =
  "mt-1.5 w-full rounded-xl bg-paper px-3.5 py-3 text-base text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-navy";

export default function Checkout() {
  const { t, lang } = useI18n();
  const { cart, user, setQty, removeItem, placeOrder } = useAcademy();
  const navigate = useNavigate();
  const [cardName, setCardName] = useState(user?.name || "");
  const [cardNumber, setCardNumber] = useState("");
  useEffect(() => {
    if (user?.name) setCardName((current) => current || user.name);
  }, [user]);
  const [error, setError] = useState("");
  const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0);

  function submit(event) {
    event.preventDefault();
    if (!user) {
      setError(t("needSignIn"));
      return;
    }
    const digits = cardNumber.replace(/\D/g, "");
    if (cardName.trim().length < 2 || digits.length < 12) {
      setError(t("needCard"));
      return;
    }
    const order = placeOrder();
    if (order) navigate("/account");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{t("checkoutTitle")}</h1>
      {cart.length === 0 ? (
        <div className="mt-10 max-w-lg rounded-[1.25rem] bg-card p-8 ring-1 ring-line">
          <h2 className="text-2xl font-semibold">{t("emptyTitle")}</h2>
          <p className="mt-2 text-muted">{t("emptyBody")}</p>
          <Link to="/shop" className="mt-5 inline-flex rounded-full bg-ember px-5 py-3 text-sm font-semibold text-black">
            {t("shop")}
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          <section className="rounded-[1.25rem] bg-card p-6 ring-1 ring-line lg:col-span-5">
            <h2 className="text-xl font-semibold">{t("yourOrder")}</h2>
            <ul className="mt-4 divide-y divide-line">
              {cart.map((line) => (
                <li key={line.id} className="flex items-start justify-between gap-3 py-4">
                  <div>
                    <p className="font-medium">{tx(line.name, lang)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button type="button" aria-label="-" onClick={() => setQty(line.id, line.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink">
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{line.qty}</span>
                      <button type="button" aria-label="+" onClick={() => setQty(line.id, line.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink">
                        +
                      </button>
                      <button type="button" onClick={() => removeItem(line.id)} className="ml-2 text-sm text-muted underline underline-offset-4">
                        {t("remove")}
                      </button>
                    </div>
                  </div>
                  <p className="font-semibold">{money(line.price * line.qty)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-center justify-between border-t border-line pt-4 text-lg font-semibold">
              <span>{t("total")}</span>
              <span>{money(total)}</span>
            </p>
          </section>

          <div className="grid gap-4 lg:col-span-7">
            <LoginPanel />
            <form onSubmit={submit} className="rounded-[1.25rem] bg-card p-5 ring-1 ring-white/10">
              <h2 className="text-xl font-semibold tracking-tight">{t("payTitle")}</h2>
              <p className="mt-2 text-sm text-muted">{t("payNote")}</p>
              <label className="mt-4 block text-sm font-medium">
                {t("cardName")}
                <input className={inputClass} value={cardName} autoComplete="cc-name" onChange={(event) => setCardName(event.target.value)} />
              </label>
              <label className="mt-3 block text-sm font-medium">
                {t("cardNumber")}
                <input
                  className={inputClass}
                  inputMode="numeric"
                  autoComplete="cc-number"
                  value={cardNumber}
                  onChange={(event) => setCardNumber(event.target.value)}
                />
              </label>
              {error ? <p className="mt-3 text-sm text-[#ffb4b4]">{error}</p> : null}
              <button
                type="submit"
                className="mt-5 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-black transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
              >
                {t("placeOrder")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

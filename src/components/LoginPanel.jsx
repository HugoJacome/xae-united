import { useState } from "react";
import { useI18n } from "../i18n.jsx";
import { demoFamilies, useAcademy } from "../state.jsx";

const inputClass =
  "mt-1.5 w-full rounded-xl bg-paper px-3.5 py-3 text-base text-ink ring-1 ring-line outline-none transition duration-300 focus:ring-2 focus:ring-navy";

export default function LoginPanel() {
  const { t } = useI18n();
  const { user, signIn, signOut } = useAcademy();
  const [email, setEmail] = useState(demoFamilies[0].email);
  const [password, setPassword] = useState("xae2027");
  const [error, setError] = useState("");

  if (user) {
    return (
      <div className="rounded-[1.25rem] bg-card p-5 ring-1 ring-white/10">
        <p className="text-sm text-muted">{t("signedInAs")}</p>
        <p className="mt-1 text-lg font-semibold">{user.name}</p>
        <p className="text-sm text-muted">{user.email}</p>
        <button type="button" onClick={signOut} className="mt-4 text-sm font-semibold text-sky underline decoration-sky/30 underline-offset-4">
          {t("switchAccount")}
        </button>
      </div>
    );
  }

  function pick(family) {
    setEmail(family.email);
    setPassword("xae2027");
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    const ok = signIn(email, password);
    setError(ok ? "" : t("loginError"));
  }

  return (
    <form onSubmit={submit} className="rounded-[1.25rem] bg-card p-5 ring-1 ring-white/10">
      <h2 className="text-xl font-semibold tracking-tight">{t("signInTitle")}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t("signInLead")}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {demoFamilies.map((family, index) => (
          <button
            key={family.id}
            type="button"
            onClick={() => pick(family)}
            className={`rounded-2xl px-3 py-3 text-left ring-1 transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${email === family.email ? "bg-white/10 ring-ember" : "bg-paper ring-transparent"}`}
          >
            <span className="block text-sm font-semibold">{index === 0 ? t("demoRegistered") : t("demoNew")}</span>
            <span className="mt-1 block text-xs leading-relaxed text-muted">{index === 0 ? t("demoRegisteredNote") : t("demoNewNote")}</span>
          </button>
        ))}
      </div>
      <label className="mt-4 block text-sm font-medium">
        {t("email")}
        <input className={inputClass} type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label className="mt-3 block text-sm font-medium">
        {t("password")}
        <input className={inputClass} type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>
      {error ? <p className="mt-3 text-sm text-[#ffb4b4]">{error}</p> : null}
      <button
        type="submit"
        className="mt-4 rounded-md bg-ember px-5 py-3 text-sm font-semibold text-white transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
      >
        {t("signIn")}
      </button>
    </form>
  );
}

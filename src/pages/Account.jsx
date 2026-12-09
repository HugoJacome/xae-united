import { useState } from "react";
import { Link } from "react-router-dom";
import { ageFromDob, campuses, categoryForAge, formatDob, money } from "../content.js";
import { tx, useI18n } from "../i18n.jsx";
import { useAcademy } from "../state.jsx";
import LoginPanel from "../components/LoginPanel.jsx";
import Carnet from "../components/Carnet.jsx";

const inputClass =
  "mt-1.5 w-full rounded-xl bg-paper px-3.5 py-3 text-base text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-navy";

function Field({ label, error, children }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {children}
      {error ? <span className="mt-1.5 block text-sm font-normal text-[#ffb4b4]">{error}</span> : null}
    </label>
  );
}

function Choice({ name, value, current, onChange, label }) {
  const on = current === value;
  return (
    <label className={`cursor-pointer rounded-full px-3 py-2 text-sm ring-1 ${on ? "bg-ember text-black ring-ember" : "bg-paper text-ink ring-line"}`}>
      <input className="sr-only" type="radio" name={name} value={value} checked={on} onChange={() => onChange(value)} />
      {label}
    </label>
  );
}

export default function Account() {
  const { t, lang } = useI18n();
  const { user, order, savePlayer, signOut, resetDemo } = useAcademy();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
        <h1 className="text-4xl font-semibold tracking-tight">{t("account")}</h1>
        <div className="mt-8">
          <LoginPanel />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-28 md:px-6 md:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{t("accountHello")}</p>
          <h1 className="text-4xl font-semibold tracking-tight">{user.name}</h1>
        </div>
        <div className="flex gap-4 text-sm font-semibold">
          <button type="button" onClick={signOut} className="text-ink underline decoration-sky/30 underline-offset-4">
            {t("signOut")}
          </button>
          <button type="button" onClick={resetDemo} className="text-muted underline underline-offset-4">
            {t("resetDemo")}
          </button>
        </div>
      </div>

      {order ? (
        <section className="mt-8 rounded-[1.25rem] bg-card p-5 ring-1 ring-line">
          <p className="text-sm font-semibold text-ember">{t("orderReady")}</p>
          <p className="mt-1 text-sm text-muted">
            {t("orderNumber")} {order.id}
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span>
                  {tx(item.name, lang)} × {item.qty}
                </span>
                <span>{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-semibold">{money(order.total)}</p>
        </section>
      ) : (
        <p className="mt-6 text-muted">
          {t("noOrder")}{" "}
          <Link to="/shop" className="font-semibold text-ink underline decoration-sky/40 underline-offset-4">
            {t("shop")}
          </Link>
        </p>
      )}

      <div className="mt-8">
        {user.player ? <Profile player={user.player} /> : <Registration />}
      </div>
    </div>
  );
}

function Profile({ player }) {
  const { t, lang } = useI18n();
  const campus = campuses.find((item) => item.id === player.campus);
  const band = categoryForAge(player.age);
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Carnet player={player} />
      <dl className="grid gap-4 rounded-[1.25rem] bg-card p-6 ring-1 ring-line">
        <div>
          <dt className="text-sm text-muted">{t("guardian")}</dt>
          <dd className="font-medium">{player.guardianName}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t("campusLabel")}</dt>
          <dd className="font-medium">{campus ? campus.name : "—"}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t("category")}</dt>
          <dd className="font-medium">{band ? `${tx(band[3], lang)} · ${tx(band[2], lang)}` : "—"}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t("dob")}</dt>
          <dd className="font-medium">{formatDob(player.dob, lang)}</dd>
        </div>
        {player.phone || player.guardianPhone ? (
          <div>
            <dt className="text-sm text-muted">{t("phone")}</dt>
            <dd className="font-medium">{player.guardianPhone || player.phone}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}

export function Registration() {
  const { t } = useI18n();
  const { user, savePlayer } = useAcademy();
  const [form, setForm] = useState({
    fullName: "",
    dob: "",
    gender: "",
    birthPlace: "",
    nationality: "",
    street: "",
    city: "",
    state: "CT",
    zip: "",
    blood: "",
    condition: "no",
    conditionNote: "",
    emergencyName: "",
    emergencyRelation: "",
    emergencyPhone: "",
    emergencyAlt: "",
    guardianName: user?.name || "",
    guardianRelation: "",
    guardianPhone: "",
    guardianEmail: user?.email || "",
    authPlay: false,
    authPhoto: false,
    authRules: false,
    position: "",
    positionOther: "",
    experience: "no",
    experienceNote: "",
    signature: "",
    photo: "",
    campus: "stamford",
  });
  const [errors, setErrors] = useState({});

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = 480 / Math.max(image.width, image.height);
      const width = Math.round(image.width * Math.min(1, scale));
      const height = Math.round(image.height * Math.min(1, scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(image, 0, 0, width, height);
      set("photo", canvas.toDataURL("image/jpeg", 0.82));
      URL.revokeObjectURL(url);
    };
    image.src = url;
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    ["fullName", "dob", "gender", "guardianName", "guardianRelation", "guardianPhone", "guardianEmail", "signature", "campus"].forEach((key) => {
      if (!String(form[key] || "").trim()) next[key] = t("required");
    });
    const age = ageFromDob(form.dob);
    if (form.dob && (age === null || age < 3 || age > 18)) next.dob = t("ageRange");
    if (!form.authPlay || !form.authPhoto || !form.authRules) next.auth = t("authNeeded");
    setErrors(next);
    if (Object.keys(next).length) return;
    savePlayer({
      ...form,
      fullName: form.fullName.trim(),
      age,
      code: "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const relations = [
    ["father", t("father")],
    ["mother", t("mother")],
    ["guardian", t("legalGuardian")],
    ["other", t("other")],
  ];
  const positions = [
    ["gk", t("gk")],
    ["def", t("def")],
    ["mid", t("mid")],
    ["fwd", t("fwd")],
    ["other", t("other")],
  ];

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight">{t("formTitle")}</h2>
        {user?.player ? null : <p className="mt-2 max-w-2xl text-muted">{t("formLead")}</p>}
        <p className="mt-1 text-sm text-muted">{t("demoStore")}</p>
      </div>

      <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
        <h3 className="text-lg font-semibold">{t("secPlayer")}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label={t("fullName")} error={errors.fullName}>
            <input className={inputClass} value={form.fullName} onChange={(event) => set("fullName", event.target.value)} />
          </Field>
          <Field label={t("dob")} error={errors.dob}>
            <input className={inputClass} type="date" value={form.dob} onChange={(event) => set("dob", event.target.value)} />
          </Field>
          <fieldset>
            <legend className="text-sm font-medium">{t("gender")}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Choice name="gender" value="male" current={form.gender} onChange={(value) => set("gender", value)} label={t("male")} />
              <Choice name="gender" value="female" current={form.gender} onChange={(value) => set("gender", value)} label={t("female")} />
            </div>
            {errors.gender ? <p className="mt-1.5 text-sm text-[#ffb4b4]">{errors.gender}</p> : null}
          </fieldset>
          <Field label={t("campusLabel")} error={errors.campus}>
            <select className={inputClass} value={form.campus} onChange={(event) => set("campus", event.target.value)}>
              {campuses.map((campus) => (
                <option key={campus.id} value={campus.id}>
                  {campus.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("birthPlace")}>
            <input className={inputClass} value={form.birthPlace} onChange={(event) => set("birthPlace", event.target.value)} />
          </Field>
          <Field label={t("nationality")}>
            <input className={inputClass} value={form.nationality} onChange={(event) => set("nationality", event.target.value)} />
          </Field>
          <Field label={t("photo")}>
            <input className={`${inputClass} file:mr-3 file:rounded-full file:border-0 file:bg-paper file:px-3 file:py-1`} type="file" accept="image/*" onChange={onPhoto} />
            <span className="mt-1.5 block text-sm font-normal text-muted">{t("photoHint")}</span>
          </Field>
        </div>
      </section>

      <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
        <h3 className="text-lg font-semibold">{t("secAddress")}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label={t("street")}>
            <input className={inputClass} value={form.street} onChange={(event) => set("street", event.target.value)} />
          </Field>
          <Field label={t("city")}>
            <input className={inputClass} value={form.city} onChange={(event) => set("city", event.target.value)} />
          </Field>
          <Field label={t("state")}>
            <input className={inputClass} value={form.state} onChange={(event) => set("state", event.target.value)} />
          </Field>
          <Field label={t("zip")}>
            <input className={inputClass} value={form.zip} onChange={(event) => set("zip", event.target.value)} />
          </Field>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
          <h3 className="text-lg font-semibold">{t("secMedical")}</h3>
          <div className="mt-4 grid gap-4">
            <Field label={t("blood")}>
              <select className={inputClass} value={form.blood} onChange={(event) => set("blood", event.target.value)}>
                <option value="">—</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", t("unknown")].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>
            <fieldset>
              <legend className="text-sm font-medium">{t("condition")}</legend>
              <div className="mt-2 flex gap-2">
                <Choice name="condition" value="no" current={form.condition} onChange={(value) => set("condition", value)} label={t("no")} />
                <Choice name="condition" value="yes" current={form.condition} onChange={(value) => set("condition", value)} label={t("yes")} />
              </div>
            </fieldset>
            {form.condition === "yes" ? (
              <Field label={t("specify")}>
                <input className={inputClass} value={form.conditionNote} onChange={(event) => set("conditionNote", event.target.value)} />
              </Field>
            ) : null}
          </div>
        </section>

        <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
          <h3 className="text-lg font-semibold">{t("secEmergency")}</h3>
          <div className="mt-4 grid gap-4">
            <Field label={t("fullName")}>
              <input className={inputClass} value={form.emergencyName} onChange={(event) => set("emergencyName", event.target.value)} />
            </Field>
            <Field label={t("relation")}>
              <input className={inputClass} value={form.emergencyRelation} onChange={(event) => set("emergencyRelation", event.target.value)} />
            </Field>
            <Field label={t("phone")}>
              <input className={inputClass} type="tel" value={form.emergencyPhone} onChange={(event) => set("emergencyPhone", event.target.value)} />
            </Field>
            <Field label={t("altPhone")}>
              <input className={inputClass} type="tel" value={form.emergencyAlt} onChange={(event) => set("emergencyAlt", event.target.value)} />
            </Field>
          </div>
        </section>
      </div>

      <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
        <h3 className="text-lg font-semibold">{t("secGuardian")}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label={t("fullName")} error={errors.guardianName}>
            <input className={inputClass} value={form.guardianName} onChange={(event) => set("guardianName", event.target.value)} />
          </Field>
          <fieldset>
            <legend className="text-sm font-medium">{t("relation")}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {relations.map(([value, label]) => (
                <Choice key={value} name="guardianRelation" value={value} current={form.guardianRelation} onChange={(next) => set("guardianRelation", next)} label={label} />
              ))}
            </div>
            {errors.guardianRelation ? <p className="mt-1.5 text-sm text-[#ffb4b4]">{errors.guardianRelation}</p> : null}
          </fieldset>
          <Field label={t("phone")} error={errors.guardianPhone}>
            <input className={inputClass} type="tel" value={form.guardianPhone} onChange={(event) => set("guardianPhone", event.target.value)} />
          </Field>
          <Field label={t("email")} error={errors.guardianEmail}>
            <input className={inputClass} type="email" value={form.guardianEmail} onChange={(event) => set("guardianEmail", event.target.value)} />
          </Field>
        </div>
      </section>

      <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
        <h3 className="text-lg font-semibold">{t("secAuth")}</h3>
        <div className="mt-4 grid gap-3">
          {[
            ["authPlay", t("authPlay")],
            ["authPhoto", t("authPhoto")],
            ["authRules", t("authRules")],
          ].map(([key, label]) => (
            <label key={key} className="flex items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" className="mt-1 h-4 w-4" checked={form[key]} onChange={(event) => set(key, event.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        {errors.auth ? <p className="mt-3 text-sm text-[#ffb4b4]">{errors.auth}</p> : null}
      </section>

      <section className="rounded-[1.25rem] bg-card p-5 ring-1 ring-line md:p-6">
        <h3 className="text-lg font-semibold">{t("secExtra")}</h3>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">{t("position")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {positions.map(([value, label]) => (
              <Choice key={value} name="position" value={value} current={form.position} onChange={(next) => set("position", next)} label={label} />
            ))}
          </div>
        </fieldset>
        {form.position === "other" ? (
          <Field label={t("specify")}>
            <input className={`${inputClass} mt-3`} value={form.positionOther} onChange={(event) => set("positionOther", event.target.value)} />
          </Field>
        ) : null}
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">{t("experience")}</legend>
          <div className="mt-2 flex gap-2">
            <Choice name="experience" value="no" current={form.experience} onChange={(value) => set("experience", value)} label={t("no")} />
            <Choice name="experience" value="yes" current={form.experience} onChange={(value) => set("experience", value)} label={t("yes")} />
          </div>
        </fieldset>
        {form.experience === "yes" ? (
          <Field label={t("which")}>
            <input className={inputClass} value={form.experienceNote} onChange={(event) => set("experienceNote", event.target.value)} />
          </Field>
        ) : null}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label={t("signature")} error={errors.signature}>
            <input className={inputClass} value={form.signature} onChange={(event) => set("signature", event.target.value)} />
          </Field>
          <Field label={t("regDate")}>
            <input className={inputClass} value={new Date().toISOString().slice(0, 10)} readOnly />
          </Field>
        </div>
      </section>

      <button
        type="submit"
        className="w-fit rounded-full bg-ember px-6 py-3 text-sm font-semibold text-black transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#b83b0d] active:scale-[0.98]"
      >
        {t("submitForm")}
      </button>
    </form>
  );
}

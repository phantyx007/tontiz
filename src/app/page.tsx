"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { landing } from "@/lib/i18n/landing";
import { PLANS, PAID_PLANS, REGULAR_PRICE } from "@/lib/plans";

// À REMPLACER par tes vraies coordonnées
const WHATSAPP_NUMBER = "22893817476";
const CONTACT_EMAIL = "rioxconstant06@gmail.com";

const section = "mx-auto w-full max-w-5xl px-4 py-16";
const card = "rounded-lg border border-white/10 bg-white/5 p-5";
const inputClass =
  "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

const fmt = (n: number) => n.toLocaleString("fr-FR");

function fill(text: string, vars: Record<string, string | number>) {
  let out = text;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{${k}}`).join(String(v));
  }
  return out;
}

function addPeriod(start: string, frequency: string, index: number) {
  const d = new Date(start + "T00:00:00");
  if (frequency === "weekly") d.setDate(d.getDate() + 7 * index);
  else if (frequency === "biweekly") d.setDate(d.getDate() + 14 * index);
  else d.setMonth(d.getMonth() + index);
  return d;
}

type Result = {
  amount: number;
  members: number;
  frequency: string;
  startDate: string;
  name: string;
};

function Demo() {
  const router = useRouter();
  const { lang } = useLanguage();
  const c = landing[lang].demo;
  const locale = lang === "fr" ? "fr-FR" : "en-GB";

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [members, setMembers] = useState("");
  const [frequency, setFrequency] = useState("monthly");
  const [startDate, setStartDate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  function handleSubmit() {
    const a = parseInt(amount, 10);
    const m = parseInt(members, 10);

    if (!a || a <= 0 || !m || m < 2 || m > 50 || !startDate) {
      setError(c.error);
      setResult(null);
      return;
    }

    setError("");
    setResult({
      amount: a,
      members: m,
      frequency,
      startDate,
      name: name.trim(),
    });
  }

  function handleSave() {
    if (!result) return;
    try {
      localStorage.setItem(
        "tontiz-draft",
        JSON.stringify({
          name: result.name,
          amount: result.amount,
          frequency: result.frequency,
          startDate: result.startDate,
        })
      );
    } catch {
      // stockage indisponible : on continue quand même
    }
    router.push("/login");
  }

  const shown = result ? Math.min(result.members, 6) : 0;

  return (
    <div className="mx-auto max-w-xl rounded-lg border border-green-500/40 bg-white/5 p-5 text-left">
      <h2 className="text-2xl font-bold">{c.title}</h2>
      <p className="mb-4 mt-1 text-sm opacity-70">{c.subtitle}</p>

      <div className="space-y-3">
        <input
          className={inputClass}
          placeholder={c.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            className={inputClass}
            type="number"
            min="1"
            placeholder={c.amount}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            className={inputClass}
            type="number"
            min="2"
            max="50"
            placeholder={c.members}
            value={members}
            onChange={(e) => setMembers(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <select
            className={inputClass}
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="weekly">{c.weekly}</option>
            <option value="biweekly">{c.biweekly}</option>
            <option value="monthly">{c.monthly}</option>
          </select>
          <input
            className={inputClass}
            type="date"
            aria-label={c.startDate}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full rounded bg-green-600 p-3 font-semibold text-white"
        >
          {c.submit}
        </button>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>

      {result && (
        <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
          <p className="text-xl font-bold text-green-400">
            {fill(c.pot, {
              amount: (result.amount * result.members).toLocaleString("fr-FR"),
            })}
          </p>

          <div>
            <p className="mb-2 font-semibold">{c.scheduleTitle}</p>
            <div className="space-y-2">
              {Array.from({ length: shown }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded border border-white/10 px-3 py-2 text-sm"
                >
                  <span>
                    {fill(c.round, { n: i + 1 })} ·{" "}
                    <span className="opacity-70">
                      {fill(c.member, { n: i + 1 })}
                    </span>
                  </span>
                  <span className="opacity-70">
                    {addPeriod(
                      result.startDate,
                      result.frequency,
                      i
                    ).toLocaleDateString(locale)}
                  </span>
                </div>
              ))}
              {result.members > shown && (
                <p className="text-sm opacity-60">
                  {fill(c.more, { n: result.members - shown })}
                </p>
              )}
            </div>
          </div>

          <p className="text-sm opacity-80">
            {fill(c.cycle, {
              n: result.members,
              date: addPeriod(
                result.startDate,
                result.frequency,
                result.members - 1
              ).toLocaleDateString(locale),
            })}
          </p>

          <button
            onClick={handleSave}
            className="w-full rounded bg-green-600 p-3 font-semibold text-white"
          >
            {c.cta}
          </button>
          <p className="text-center text-xs opacity-60">{c.ctaNote}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { lang } = useLanguage();
  const c = landing[lang];
  const p = c.pricing;

  return (
    <div className="min-h-screen scroll-smooth">
      {/* En-tête */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 pr-28">
          <a href="#top" className="text-xl font-bold text-green-500">
            Tontiz
          </a>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            <a href="#demo" className="hover:underline">
              {c.nav.demo}
            </a>
            <a href="#features" className="hover:underline">
              {c.nav.features}
            </a>
            <a href="#pricing" className="hover:underline">
              {c.nav.pricing}
            </a>
            <a href="#faq" className="hover:underline">
              {c.nav.faq}
            </a>
            <a href="#contact" className="hover:underline">
              {c.nav.contact}
            </a>
          </nav>

          <Link
            href="/login"
            className="rounded bg-green-600 px-4 py-1.5 text-sm font-semibold text-white"
          >
            {c.nav.login}
          </Link>
        </div>
      </header>

      {/* Accroche */}
      <section id="top" className="mx-auto max-w-3xl px-4 pb-8 pt-20 text-center">
        <span className="inline-block rounded-full border border-green-600 px-3 py-1 text-xs text-green-400">
          {c.hero.badge}
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
          {c.hero.title}
        </h1>
        <p className="mt-5 text-lg opacity-80">{c.hero.subtitle}</p>

        <div className="mt-8">
          <a
            href="#demo"
            className="inline-block rounded bg-green-600 px-6 py-3 font-semibold text-white"
          >
            {c.hero.cta}
          </a>
        </div>
        <p className="mt-4 text-sm opacity-60">{c.hero.note}</p>
      </section>

      {/* Simulateur : le moment magique, avant l'inscription */}
      <section id="demo" className="mx-auto w-full max-w-5xl px-4 pb-16">
        <Demo />
      </section>

      {/* Problème / Solution */}
      <section className={section}>
        <h2 className="mb-8 text-center text-3xl font-bold">
          {c.problem.title}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className={`${card} border-red-500/40`}>
            <h3 className="mb-2 text-lg font-semibold text-red-400">
              {c.problem.problemTitle}
            </h3>
            <p className="opacity-80">{c.problem.problem}</p>
          </div>
          <div className={`${card} border-green-500/40`}>
            <h3 className="mb-2 text-lg font-semibold text-green-400">
              {c.problem.solutionTitle}
            </h3>
            <p className="opacity-80">{c.problem.solution}</p>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="features" className={section}>
        <h2 className="text-center text-3xl font-bold">{c.features.title}</h2>
        <p className="mb-8 mt-2 text-center opacity-70">
          {c.features.subtitle}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.items.map((item) => (
            <div key={item.title} className={card}>
              <div className="text-3xl">{item.icon}</div>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm opacity-70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="how" className={section}>
        <h2 className="mb-8 text-center text-3xl font-bold">{c.steps.title}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {c.steps.items.map((step, i) => (
            <div key={step.title} className={card}>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm opacity-70">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tarifs (prix et limites lus dans src/lib/plans.ts) */}
      <section id="pricing" className={section}>
        <h2 className="text-center text-3xl font-bold">{p.title}</h2>
        <p className="mx-auto mb-10 mt-2 max-w-2xl text-center opacity-70">
          {p.subtitle}
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Gratuit */}
          <div className="flex flex-col rounded-lg border border-white/15 p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-semibold">{p.names.free}</h3>
              <span className="rounded-full border border-green-500/60 px-2 py-0.5 text-xs text-green-400">
                {p.available}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold">0</p>
            <p className="text-sm opacity-60">FCFA</p>

            <ul className="mt-5 flex-1 space-y-2 text-sm">
              <li>✓ {p.tontineOne}</li>
              <li>✓ {fill(p.members, { m: PLANS.free.members })}</li>
              {p.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>

            <a
              href="#demo"
              className="mt-5 block rounded bg-green-600 py-2 text-center font-semibold text-white"
            >
              {p.ctaFree}
            </a>
          </div>

          {/* Plans payants */}
          {PAID_PLANS.map((id) => {
            const price = PLANS[id].price;
            const regular = REGULAR_PRICE[id];
            const percent =
              regular && regular > price
                ? Math.round(((regular - price) / regular) * 100)
                : 0;
            const highlighted = id === "standard";

            return (
              <div
                key={id}
                className={`relative flex flex-col rounded-lg border p-5 ${highlighted
                  ? "border-green-500 bg-green-500/5"
                  : "border-white/15"
                  }`}
              >
                {highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-green-600 px-3 py-0.5 text-xs font-semibold text-white">
                    {p.recommended}
                  </span>
                )}

                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold">{p.names[id]}</h3>
                  {percent > 0 && (
                    <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                      -{percent}%
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  {regular && regular > price && (
                    <p className="text-sm line-through opacity-60">
                      {fmt(regular)} FCFA
                    </p>
                  )}
                  <p className="text-3xl font-bold text-green-400">
                    {fmt(price)}
                  </p>
                  <p className="text-sm opacity-60">FCFA {p.perPeriod}</p>
                  {percent > 0 && (
                    <p className="mt-1 text-xs text-green-400">{p.launch}</p>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-2 text-sm">
                  <li>✓ {fill(p.tontines, { n: PLANS[id].tontines })}</li>
                  <li>✓ {fill(p.members, { m: PLANS[id].members })}</li>
                  {p.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>

                <Link
                  href="/billing"
                  className={`mt-5 block rounded py-2 text-center font-semibold ${highlighted
                    ? "bg-green-600 text-white"
                    : "border border-white/40"
                    }`}
                >
                  {p.ctaPaid}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs opacity-60">
          {p.note}
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${section} max-w-3xl`}>
        <h2 className="mb-8 text-center text-3xl font-bold">{c.faq.title}</h2>
        <div className="space-y-3">
          {c.faq.items.map((item) => (
            <details key={item.q} className={`${card} group`}>
              <summary className="cursor-pointer list-none font-semibold">
                <span className="mr-2 text-green-500 group-open:hidden">+</span>
                <span className="mr-2 hidden text-green-500 group-open:inline">
                  −
                </span>
                {item.q}
              </summary>
              <p className="mt-3 text-sm opacity-80">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`${section} max-w-3xl text-center`}>
        <h2 className="text-3xl font-bold">{c.contact.title}</h2>
        <p className="mt-2 opacity-70">{c.contact.text}</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-green-600 px-6 py-3 font-semibold text-white"
          >
            💬 {c.contact.whatsapp}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded border border-white/30 px-6 py-3 font-semibold"
          >
            ✉️ {c.contact.email}
          </a>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="border-t border-white/10 py-6 text-center text-sm opacity-60">
        {c.footer}
      </footer>
    </div>
  );
}
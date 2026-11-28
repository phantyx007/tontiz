"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { landing } from "@/lib/i18n/landing";

// À REMPLACER par tes vraies coordonnées
const WHATSAPP_NUMBER = "22893817476";
const CONTACT_EMAIL = "rioxcontant06@gmail.com";

const section = "mx-auto w-full max-w-5xl px-4 py-16";
const card = "rounded-lg border border-white/10 bg-white/5 p-5";

export default function Home() {
  const { lang } = useLanguage();
  const c = landing[lang];

  return (
    <div className="min-h-screen scroll-smooth">
      {/* En-tête */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 pr-28">
          <a href="#top" className="text-xl font-bold text-green-500">
            Tontiz
          </a>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            <a href="#features" className="hover:underline">
              {c.nav.features}
            </a>
            <a href="#how" className="hover:underline">
              {c.nav.how}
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
      <section id="top" className="mx-auto max-w-3xl px-4 py-20 text-center">
        <span className="inline-block rounded-full border border-green-600 px-3 py-1 text-xs text-green-400">
          {c.hero.badge}
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
          {c.hero.title}
        </h1>
        <p className="mt-5 text-lg opacity-80">{c.hero.subtitle}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="rounded bg-green-600 px-6 py-3 font-semibold text-white"
          >
            {c.hero.cta}
          </Link>
          <a
            href="#how"
            className="rounded border border-white/30 px-6 py-3 font-semibold"
          >
            {c.hero.secondary}
          </a>
        </div>
        <p className="mt-4 text-sm opacity-60">{c.hero.note}</p>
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

      {/* Tarifs */}
      <section id="pricing" className={section}>
        <h2 className="text-center text-3xl font-bold">{c.pricing.title}</h2>
        <p className="mb-8 mt-2 text-center opacity-70">
          {c.pricing.subtitle}
        </p>
        <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
          {c.pricing.plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`${card} ${i === 0 ? "border-green-500/60" : ""}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <span className="rounded-full border border-white/30 px-2 py-0.5 text-xs">
                  {plan.tag}
                </span>
              </div>
              <p className="mt-2 text-lg font-bold text-green-400">
                {plan.price}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {plan.items.map((it) => (
                  <li key={it}>✓ {it}</li>
                ))}
              </ul>
              {i === 0 ? (
                <Link
                  href="/login"
                  className="mt-5 block rounded bg-green-600 py-2 text-center font-semibold text-white"
                >
                  {plan.cta}
                </Link>
              ) : (
                <a
                  href="#contact"
                  className="mt-5 block rounded border border-white/30 py-2 text-center font-semibold"
                >
                  {plan.cta}
                </a>
              )}
            </div>
          ))}
        </div>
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
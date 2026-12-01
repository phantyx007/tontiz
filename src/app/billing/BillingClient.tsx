"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage, D } from "@/lib/i18n/LanguageProvider";
import { billingText } from "@/lib/i18n/billing";
import {
    PLANS,
    PAID_PLANS,
    REGULAR_PRICE,
    type PlanId,
    type PaidPlan,
} from "@/lib/plans";

const fmt = (n: number) => n.toLocaleString("fr-FR");

export default function BillingClient({
    plan,
    expiresAt,
}: {
    plan: PlanId;
    expiresAt: string | null;
}) {
    const { lang } = useLanguage();
    const c = billingText[lang];

    const [loadingPlan, setLoadingPlan] = useState<PaidPlan | null>(null);
    const [message, setMessage] = useState("");

    async function handlePay(target: PaidPlan) {
        setLoadingPlan(target);
        setMessage("");

        try {
            const res = await fetch("/api/billing/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ plan: target }),
            });
            const json = await res.json();

            if (!res.ok || !json.url) {
                setMessage(c.error);
                setLoadingPlan(null);
                return;
            }

            window.location.href = json.url;
        } catch {
            setMessage(c.error);
            setLoadingPlan(null);
        }
    }

    const features = [c.f1, c.f2, c.f3, c.f4];

    return (
        <div className="w-full max-w-5xl space-y-8 py-8">
            <Link href="/dashboard" className="text-sm underline">
                {c.back}
            </Link>

            <div className="text-center">
                <h1 className="text-3xl font-bold">{c.title}</h1>
                <p className="mt-2 opacity-70">{c.subtitle}</p>
                <p className="mt-3 text-sm opacity-80">
                    {c.current} <strong>{c.names[plan]}</strong>
                    {plan !== "free" && expiresAt && (
                        <>
                            {" "}
                            · {c.until} <D value={expiresAt.slice(0, 10)} />
                        </>
                    )}
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {/* Plan gratuit */}
                <div
                    className={`flex flex-col rounded-lg border p-5 ${plan === "free" ? "border-green-500/60" : "border-white/15"
                        }`}
                >
                    <h2 className="text-xl font-semibold">{c.names.free}</h2>
                    <p className="mt-4 text-3xl font-bold">0</p>
                    <p className="text-sm opacity-60">FCFA</p>

                    <ul className="mt-5 flex-1 space-y-2 text-sm">
                        <li>✓ {c.tontineOne}</li>
                        <li>✓ {c.members.replace("{m}", String(PLANS.free.members))}</li>
                        {features.map((f) => (
                            <li key={f}>✓ {f}</li>
                        ))}
                    </ul>

                    {plan === "free" && (
                        <div className="mt-5 rounded border border-green-500/60 p-2 text-center text-sm font-semibold text-green-400">
                            {c.currentBadge}
                        </div>
                    )}
                </div>

                {/* Plans payants */}
                {PAID_PLANS.map((p) => {
                    const regular = REGULAR_PRICE[p];
                    const price = PLANS[p].price;
                    const percent =
                        regular && regular > price
                            ? Math.round(((regular - price) / regular) * 100)
                            : 0;
                    const isCurrent = plan === p;
                    const highlighted = p === "standard";

                    return (
                        <div
                            key={p}
                            className={`relative flex flex-col rounded-lg border p-5 ${highlighted
                                    ? "border-green-500 bg-green-500/5"
                                    : "border-white/15"
                                }`}
                        >
                            {highlighted && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-green-600 px-3 py-0.5 text-xs font-semibold text-white">
                                    {c.recommended}
                                </span>
                            )}

                            <div className="flex items-center justify-between gap-2">
                                <h2 className="text-xl font-semibold">{c.names[p]}</h2>
                                {percent > 0 && (
                                    <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                                        {c.save.replace("{p}", String(percent))}
                                    </span>
                                )}
                            </div>

                            <div className="mt-4">
                                {regular && regular > price && (
                                    <p className="text-sm opacity-60 line-through">
                                        {fmt(regular)} FCFA
                                    </p>
                                )}
                                <p className="text-3xl font-bold text-green-400">
                                    {fmt(price)}
                                </p>
                                <p className="text-sm opacity-60">
                                    FCFA {c.perPeriod}
                                </p>
                                {percent > 0 && (
                                    <p className="mt-1 text-xs text-green-400">{c.launch}</p>
                                )}
                            </div>

                            <ul className="mt-5 flex-1 space-y-2 text-sm">
                                <li>
                                    ✓ {c.tontines.replace("{n}", String(PLANS[p].tontines))}
                                </li>
                                <li>
                                    ✓ {c.members.replace("{m}", String(PLANS[p].members))}
                                </li>
                                {features.map((f) => (
                                    <li key={f}>✓ {f}</li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handlePay(p)}
                                disabled={loadingPlan !== null}
                                className={`mt-5 w-full rounded p-2 font-semibold disabled:opacity-50 ${highlighted
                                        ? "bg-green-600 text-white"
                                        : "border border-white/40"
                                    }`}
                            >
                                {loadingPlan === p
                                    ? c.redirecting
                                    : (isCurrent ? c.renew : c.pay).replace(
                                        "{plan}",
                                        c.names[p]
                                    )}
                            </button>
                        </div>
                    );
                })}
            </div>

            <p className="mx-auto max-w-2xl text-center text-xs opacity-60">
                {c.note}
            </p>
            {message && (
                <p className="text-center text-sm text-red-500">{message}</p>
            )}
        </div>
    );
}
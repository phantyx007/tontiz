"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage, D } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";

type PublicContribution = {
    member: string;
    amount: number;
    status: string;
};

type PublicRound = {
    round_number: number;
    cycle: number;
    due_date: string;
    status: string;
    beneficiary: string | null;
    contributions: PublicContribution[];
};

export type PublicData = {
    name: string;
    contribution_amount: number;
    frequency: string;
    members_count: number;
    rounds: PublicRound[];
};

const badgeColor: Record<string, string> = {
    paid: "bg-green-600 text-white",
    pending: "bg-gray-500 text-white",
    late: "bg-red-600 text-white",
};

export default function PublicView({ data }: { data: PublicData | null }) {
    const { t } = useLanguage();
    const [today, setToday] = useState("");

    // La date du jour est lue dans le navigateur
    useEffect(() => {
        setToday(new Date().toISOString().slice(0, 10));
    }, []);

    if (!data) {
        return (
            <div className="w-full max-w-md space-y-4 py-8 text-center">
                <p>{t("public.notFound")}</p>
                <Link href="/" className="inline-block text-sm underline">
                    Tontiz
                </Link>
            </div>
        );
    }

    const cycles = Array.from(new Set(data.rounds.map((r) => r.cycle ?? 1))).sort(
        (a, b) => a - b
    );

    return (
        <div className="w-full max-w-md space-y-6 py-8">
            <div>
                <span className="rounded-full border border-green-600 px-3 py-1 text-xs text-green-400">
                    {t("public.readOnly")}
                </span>
                <h1 className="mt-3 text-2xl font-bold">{data.name}</h1>
                <p className="text-sm opacity-70">
                    {data.contribution_amount.toLocaleString("fr-FR")} FCFA ·{" "}
                    {t(`freq.${data.frequency}` as TranslationKey)} ·{" "}
                    {t("public.members", { n: data.members_count })}
                </p>
            </div>

            {data.rounds.length === 0 ? (
                <p className="text-sm opacity-70">{t("pay.noContrib")}</p>
            ) : (
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold">{t("rounds.title")}</h2>

                    {cycles.map((cycle) => {
                        const cycleRounds = data.rounds.filter(
                            (r) => (r.cycle ?? 1) === cycle
                        );

                        return (
                            <div key={cycle} className="space-y-3">
                                <h3 className="font-semibold text-green-400">
                                    {t("cycle.title", { n: cycle })}
                                </h3>

                                {cycleRounds.map((r, index) => {
                                    const total = r.contributions.reduce(
                                        (s, c) => s + c.amount,
                                        0
                                    );
                                    const paid = r.contributions
                                        .filter((c) => c.status === "paid")
                                        .reduce((s, c) => s + c.amount, 0);
                                    const percent =
                                        total > 0 ? Math.round((paid / total) * 100) : 0;

                                    return (
                                        <div
                                            key={r.round_number}
                                            className="space-y-3 rounded border p-3"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="font-semibold">
                                                        {t("rounds.round", {
                                                            n: index + 1,
                                                            name: r.beneficiary ?? "?",
                                                        })}
                                                    </p>
                                                    <p className="text-sm opacity-70">
                                                        {t("rounds.due")}
                                                        <D value={r.due_date} />
                                                    </p>
                                                </div>
                                                <span className="rounded border px-2 py-0.5 text-xs">
                                                    {t(`round.status.${r.status}` as TranslationKey)}
                                                </span>
                                            </div>

                                            <div>
                                                <p className="text-sm">
                                                    {t("pay.collected", {
                                                        paid: paid.toLocaleString("fr-FR"),
                                                        total: total.toLocaleString("fr-FR"),
                                                    })}
                                                </p>
                                                <div className="mt-1 h-2 w-full overflow-hidden rounded bg-gray-700">
                                                    <div
                                                        className="h-full bg-green-600"
                                                        style={{ width: `${percent}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                {r.contributions.map((c, i) => {
                                                    const status =
                                                        c.status === "paid"
                                                            ? "paid"
                                                            : today && r.due_date < today
                                                                ? "late"
                                                                : "pending";
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="flex items-center justify-between gap-2 text-sm"
                                                        >
                                                            <span className="truncate font-medium">
                                                                {c.member}
                                                            </span>
                                                            <span
                                                                className={`shrink-0 rounded px-2 py-0.5 text-xs ${badgeColor[status]}`}
                                                            >
                                                                {t(`pay.${status}` as TranslationKey)}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            )}

            <Link
                href="/"
                className="block rounded border border-white/30 p-3 text-center text-sm font-semibold"
            >
                {t("public.cta")}
            </Link>
        </div>
    );
}
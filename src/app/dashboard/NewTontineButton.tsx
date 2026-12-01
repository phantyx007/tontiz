"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { limitsText } from "@/lib/i18n/limits";
import { billingText } from "@/lib/i18n/billing";
import type { PlanId } from "@/lib/plans";

export default function NewTontineButton({
    limitReached,
    plan,
    limit,
}: {
    limitReached: boolean;
    plan: PlanId;
    limit: number;
}) {
    const { t, lang } = useLanguage();
    const l = limitsText[lang];
    const planName = billingText[lang].names[plan];
    const [open, setOpen] = useState(false);

    const buttonClass =
        "block w-full rounded bg-green-600 p-3 text-center font-semibold text-white";

    if (!limitReached) {
        return (
            <Link href="/tontines/new" className={buttonClass}>
                {t("dashboard.new")}
            </Link>
        );
    }

    return (
        <>
            <button onClick={() => setOpen(true)} className={buttonClass}>
                {t("dashboard.new")}
            </button>

            {open && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    onClick={() => setOpen(false)}
                >
                    <div
                        className="w-full max-w-sm space-y-4 rounded-lg border border-green-500/50 bg-neutral-900 p-5 text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-bold text-white">{l.upgradeTitle}</h2>
                        <p className="text-sm text-gray-200">
                            {l.upgradeText
                                .replace("{plan}", planName)
                                .replace("{n}", String(limit))}
                        </p>

                        <div className="flex flex-col gap-2">
                            <Link
                                href="/billing"
                                className="rounded bg-green-600 p-2 text-center font-semibold text-white"
                            >
                                {l.seePlans}
                            </Link>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-sm text-white underline"
                            >
                                {l.close}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { billingText } from "@/lib/i18n/billing";

export default function ReturnView({
    result,
}: {
    result: "paid" | "pending" | "failed";
}) {
    const { lang } = useLanguage();
    const c = billingText[lang];

    const content = {
        paid: { title: c.paidTitle, text: c.paidText },
        pending: { title: c.pendingTitle, text: c.pendingText },
        failed: { title: c.failedTitle, text: c.failedText },
    }[result];

    return (
        <div className="w-full max-w-md space-y-4 py-8 text-center">
            <h1 className="text-2xl font-bold">{content.title}</h1>
            <p className="opacity-80">{content.text}</p>

            <div className="flex flex-col gap-2">
                {result === "pending" && (
                    <a
                        href=""
                        className="rounded bg-green-600 p-2 font-semibold text-white"
                    >
                        {c.refresh}
                    </a>
                )}
                {result === "failed" && (
                    <Link
                        href="/billing"
                        className="rounded bg-green-600 p-2 font-semibold text-white"
                    >
                        {c.retry}
                    </Link>
                )}
                <Link
                    href="/dashboard"
                    className="rounded border border-white/30 p-2 font-semibold"
                >
                    {c.toDashboard}
                </Link>
            </div>
        </div>
    );
}
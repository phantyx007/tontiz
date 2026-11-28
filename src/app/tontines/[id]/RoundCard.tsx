"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage, D } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";

type Contribution = {
    id: string;
    memberName: string;
    phone: string | null;
    amount: number;
    status: string;
};

// Transforme un numéro saisi en numéro utilisable par WhatsApp
function toWhatsAppNumber(phone: string) {
    const digits = phone.replace(/\D/g, "");
    if (digits.startsWith("00")) return digits.slice(2);
    if (digits.length === 8) return "228" + digits; // numéro togolais local
    return digits;
}

export default function RoundCard({
    tontineName,
    roundNumber,
    beneficiaryName,
    dueDate,
    roundStatus,
    contributions,
}: {
    tontineName: string;
    roundNumber: number;
    beneficiaryName: string;
    dueDate: string;
    roundStatus: string;
    contributions: Contribution[];
}) {
    const router = useRouter();
    const supabase = createClient();
    const { t, lang } = useLanguage();

    const [today, setToday] = useState("");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [message, setMessage] = useState("");

    // La date du jour est lue dans le navigateur
    useEffect(() => {
        setToday(new Date().toISOString().slice(0, 10));
    }, []);

    const total = contributions.reduce((sum, c) => sum + c.amount, 0);
    const paid = contributions
        .filter((c) => c.status === "paid")
        .reduce((sum, c) => sum + c.amount, 0);
    const percent = total > 0 ? Math.round((paid / total) * 100) : 0;

    function displayStatus(c: Contribution) {
        if (c.status === "paid") return "paid";
        if (today && dueDate < today) return "late";
        return "pending";
    }

    function whatsappLink(c: Contribution) {
        if (!c.phone) return null;
        const number = toWhatsAppNumber(c.phone);
        if (!number) return null;

        const text = t("remind.message", {
            name: c.memberName,
            amount: c.amount.toLocaleString("fr-FR"),
            tontine: tontineName,
            round: roundNumber,
            date: new Date(dueDate + "T00:00:00").toLocaleDateString(
                lang === "fr" ? "fr-FR" : "en-GB"
            ),
        });

        return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    }

    async function setPaid(id: string, isPaid: boolean) {
        setBusyId(id);
        setMessage("");

        try {
            const { error } = await supabase
                .from("contributions")
                .update({
                    status: isPaid ? "paid" : "pending",
                    paid_at: isPaid ? new Date().toISOString() : null,
                })
                .eq("id", id);

            if (error) {
                setMessage(error.message);
                return;
            }

            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setBusyId(null);
        }
    }

    const badgeColor: Record<string, string> = {
        paid: "bg-green-600 text-white",
        pending: "bg-gray-500 text-white",
        late: "bg-red-600 text-white",
    };

    return (
        <div className="space-y-3 rounded border p-3">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <p className="font-semibold">
                        {t("rounds.round", { n: roundNumber, name: beneficiaryName })}
                    </p>
                    <p className="text-sm opacity-70">
                        {t("rounds.due")}
                        <D value={dueDate} />
                    </p>
                </div>
                <span className="rounded border px-2 py-0.5 text-xs">
                    {t(`round.status.${roundStatus}` as TranslationKey)}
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

            {contributions.length === 0 ? (
                <p className="text-sm opacity-70">{t("pay.noContrib")}</p>
            ) : (
                <div className="space-y-3">
                    {contributions.map((c) => {
                        const status = displayStatus(c);
                        const link = status !== "paid" ? whatsappLink(c) : null;

                        return (
                            <div
                                key={c.id}
                                className="flex items-center justify-between gap-2 text-sm"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-medium">{c.memberName}</p>
                                    <span
                                        className={`inline-block rounded px-2 py-0.5 text-xs ${badgeColor[status]}`}
                                    >
                                        {t(`pay.${status}` as TranslationKey)}
                                    </span>
                                </div>

                                <div className="flex shrink-0 flex-col items-end gap-1">
                                    {c.status === "paid" ? (
                                        <button
                                            onClick={() => setPaid(c.id, false)}
                                            disabled={busyId === c.id}
                                            className="text-xs underline disabled:opacity-50"
                                        >
                                            {t("pay.undo")}
                                        </button>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => setPaid(c.id, true)}
                                                disabled={busyId === c.id}
                                                className="rounded bg-green-600 px-3 py-1 text-xs font-semibold text-white disabled:opacity-50"
                                            >
                                                {busyId === c.id ? "..." : t("pay.markPaid")}
                                            </button>
                                            {link && (
                                                <a
                                                    href={link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs underline"
                                                >
                                                    {t("pay.remind")}
                                                </a>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
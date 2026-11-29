"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type Member = { id: string; payout_position: number };

function addPeriod(start: string, frequency: string, index: number) {
    const d = new Date(start + "T00:00:00");
    if (frequency === "weekly") d.setDate(d.getDate() + 7 * index);
    else if (frequency === "biweekly") d.setDate(d.getDate() + 14 * index);
    else d.setMonth(d.getMonth() + index);
    return d.toISOString().slice(0, 10);
}

export default function NewCycleButton({
    tontineId,
    frequency,
    amount,
    members,
    lastRoundNumber,
    lastDueDate,
    lastCycle,
}: {
    tontineId: string;
    frequency: string;
    amount: number;
    members: Member[];
    lastRoundNumber: number;
    lastDueDate: string;
    lastCycle: number;
}) {
    const router = useRouter();
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleCreate() {
        if (members.length < 2) {
            setMessage(t("rounds.min2"));
            return;
        }
        if (
            !window.confirm(
                t("cycle.confirm", { n: lastCycle + 1, m: members.length })
            )
        )
            return;

        setLoading(true);
        setMessage("");

        try {
            const supabase = createClient();

            const sorted = [...members].sort(
                (a, b) => a.payout_position - b.payout_position
            );

            const roundsToInsert = sorted.map((m, i) => ({
                tontine_id: tontineId,
                round_number: lastRoundNumber + i + 1,
                cycle: lastCycle + 1,
                beneficiary_id: m.id,
                due_date: addPeriod(lastDueDate, frequency, i + 1),
                status: i === 0 ? "open" : "upcoming",
            }));

            const { data: rounds, error } = await supabase
                .from("rounds")
                .insert(roundsToInsert)
                .select("id");

            if (error || !rounds) {
                setMessage(error?.message ?? t("cycle.error"));
                return;
            }

            const contributions = rounds.flatMap((r) =>
                sorted.map((m) => ({
                    round_id: r.id,
                    member_id: m.id,
                    amount,
                    status: "pending",
                }))
            );

            const { error: cError } = await supabase
                .from("contributions")
                .insert(contributions);

            if (cError) {
                setMessage(cError.message);
                return;
            }

            // L'ancien cycle est clôturé
            await supabase
                .from("rounds")
                .update({ status: "closed" })
                .eq("tontine_id", tontineId)
                .eq("cycle", lastCycle);

            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-2 rounded border border-green-500/50 p-3">
            <p className="text-sm opacity-80">{t("cycle.text")}</p>
            <button
                onClick={handleCreate}
                disabled={loading}
                className="w-full rounded bg-green-600 p-3 font-semibold text-white disabled:opacity-50"
            >
                {loading ? t("cycle.creating") : t("cycle.new")}
            </button>
            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
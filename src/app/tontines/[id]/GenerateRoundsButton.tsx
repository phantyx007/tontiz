"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Member = { id: string; payout_position: number };

function addPeriod(start: string, frequency: string, index: number) {
    const d = new Date(start + "T00:00:00");
    if (frequency === "weekly") d.setDate(d.getDate() + 7 * index);
    else if (frequency === "biweekly") d.setDate(d.getDate() + 14 * index);
    else d.setMonth(d.getMonth() + index);
    return d.toISOString().slice(0, 10);
}

export default function GenerateRoundsButton({
    tontineId,
    startDate,
    frequency,
    amount,
    members,
}: {
    tontineId: string;
    startDate: string;
    frequency: string;
    amount: number;
    members: Member[];
}) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleGenerate() {
        if (members.length < 2) {
            setMessage("Ajoute au moins 2 membres avant de générer les tours.");
            return;
        }
        if (
            !window.confirm(
                `Générer ${members.length} tours ? Les membres ne pourront plus changer d'ordre facilement ensuite.`
            )
        )
            return;

        setLoading(true);
        setMessage("");

        try {
            const sorted = [...members].sort(
                (a, b) => a.payout_position - b.payout_position
            );

            const roundsToInsert = sorted.map((m, i) => ({
                tontine_id: tontineId,
                round_number: i + 1,
                beneficiary_id: m.id,
                due_date: addPeriod(startDate, frequency, i),
                status: i === 0 ? "open" : "upcoming",
            }));

            const { data: rounds, error } = await supabase
                .from("rounds")
                .insert(roundsToInsert)
                .select("id");

            if (error || !rounds) {
                setMessage(error?.message ?? "Erreur lors de la génération.");
                return;
            }

            // Une cotisation "en attente" par membre et par tour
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

            router.refresh();
        } catch {
            setMessage("Impossible de joindre le serveur.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-2">
            <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full rounded bg-green-600 p-3 font-semibold text-white disabled:opacity-50"
            >
                {loading ? "Génération..." : "Générer les tours"}
            </button>
            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
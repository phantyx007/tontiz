"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function NewTontinePage() {
    const router = useRouter();
    const supabase = createClient();

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [frequency, setFrequency] = useState("monthly");
    const [startDate, setStartDate] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit() {
        setMessage("");

        if (!name || !amount || !startDate) {
            setMessage("Remplis tous les champs.");
            return;
        }

        setLoading(true);

        try {
            const { data: userData } = await supabase.auth.getUser();
            const user = userData.user;

            if (!user) {
                router.push("/login");
                return;
            }

            const { data: tontine, error } = await supabase
                .from("tontines")
                .insert({
                    name,
                    contribution_amount: parseInt(amount, 10),
                    frequency,
                    start_date: startDate,
                    created_by: user.id,
                })
                .select()
                .single();

            if (error || !tontine) {
                setMessage(error?.message ?? "Erreur lors de la création.");
                return;
            }

            // Ajouter le créateur comme premier membre (admin)
            const { error: memberError } = await supabase.from("members").insert({
                tontine_id: tontine.id,
                user_id: user.id,
                full_name: user.user_metadata?.full_name ?? user.email ?? "Admin",
                role: "admin",
                payout_position: 1,
            });

            if (memberError) {
                setMessage(memberError.message);
                return;
            }

            router.push("/dashboard");
            router.refresh();
        } catch {
            setMessage("Impossible de joindre le serveur. Vérifie ta connexion.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4">
                <h1 className="text-2xl font-bold">Nouvelle tontine</h1>

                <input
                    className="w-full rounded border p-2 text-black"
                    placeholder="Nom (ex : Tontine des amis)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="w-full rounded border p-2 text-black"
                    type="number"
                    min="1"
                    placeholder="Montant de la cotisation (FCFA)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <select
                    className="w-full rounded border p-2 text-black"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                >
                    <option value="weekly">Chaque semaine</option>
                    <option value="biweekly">Toutes les 2 semaines</option>
                    <option value="monthly">Chaque mois</option>
                </select>

                <div>
                    <label className="mb-1 block text-sm">Date de début</label>
                    <input
                        className="w-full rounded border p-2 text-black"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full rounded bg-green-600 p-2 font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "Création..." : "Créer la tontine"}
                </button>

                {message && <p className="text-sm text-red-500">{message}</p>}

                <Link href="/dashboard" className="block text-sm underline">
                    Retour
                </Link>
            </div>
        </main>
    );
}
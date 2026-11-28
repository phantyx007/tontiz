"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

export default function AddMemberForm({
    tontineId,
    nextPosition,
}: {
    tontineId: string;
    nextPosition: number;
}) {
    const router = useRouter();
    const supabase = createClient();

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleAdd() {
        setMessage("");

        if (!fullName.trim()) {
            setMessage("Le nom est obligatoire.");
            return;
        }

        setLoading(true);

        try {
            const { error } = await supabase.from("members").insert({
                tontine_id: tontineId,
                full_name: fullName.trim(),
                phone: phone.trim() || null,
                payout_position: nextPosition,
                role: "member",
            });

            if (error) {
                setMessage(error.message);
                return;
            }

            setFullName("");
            setPhone("");
            router.refresh();
        } catch {
            setMessage("Impossible de joindre le serveur.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-3 rounded border p-3">
            <h2 className="font-semibold">Ajouter un membre</h2>

            <input
                className={inputClass}
                placeholder="Nom complet"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="words"
                spellCheck={false}
            />

            <input
                className={inputClass}
                type="tel"
                placeholder="Téléphone (ex : +228 90 00 00 00)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />

            <button
                onClick={handleAdd}
                disabled={loading}
                className="w-full rounded bg-green-600 p-2 font-semibold text-white disabled:opacity-50"
            >
                {loading ? "Ajout..." : "Ajouter"}
            </button>

            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
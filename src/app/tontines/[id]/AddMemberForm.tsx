"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

const FREE_MEMBER_LIMIT = 5;

export default function AddMemberForm({
    tontineId,
    nextPosition,
}: {
    tontineId: string;
    nextPosition: number;
}) {
    const router = useRouter();
    const supabase = createClient();
    const { t } = useLanguage();

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleAdd() {
        setMessage("");

        if (!fullName.trim()) {
            setMessage(t("member.nameRequired"));
            return;
        }

        if (nextPosition > FREE_MEMBER_LIMIT) {
            setMessage(t("member.limit", { n: FREE_MEMBER_LIMIT }));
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
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-3 rounded border p-3">
            <h2 className="font-semibold">{t("member.addTitle")}</h2>

            <input
                className={inputClass}
                placeholder={t("member.namePh")}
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
                placeholder={t("member.phonePh")}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />

            <button
                onClick={handleAdd}
                disabled={loading}
                className="w-full rounded bg-green-600 p-2 font-semibold text-white disabled:opacity-50"
            >
                {loading ? t("member.adding") : t("member.addBtn")}
            </button>

            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
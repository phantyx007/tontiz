"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { limitsText } from "@/lib/i18n/limits";
import { billingText } from "@/lib/i18n/billing";
import type { PlanId } from "@/lib/plans";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

export default function AddMemberForm({
    tontineId,
    nextPosition,
    memberLimit,
    plan,
}: {
    tontineId: string;
    nextPosition: number;
    memberLimit: number;
    plan: PlanId;
}) {
    const router = useRouter();
    const { t, lang } = useLanguage();

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [showUpgrade, setShowUpgrade] = useState(false);
    const [loading, setLoading] = useState(false);

    const limitMessage = limitsText[lang].memberLimit
        .replace("{plan}", billingText[lang].names[plan])
        .replace("{n}", String(memberLimit));

    async function handleAdd() {
        setMessage("");
        setShowUpgrade(false);

        if (!fullName.trim()) {
            setMessage(t("member.nameRequired"));
            return;
        }

        if (nextPosition > memberLimit) {
            setMessage(limitMessage);
            setShowUpgrade(true);
            return;
        }

        setLoading(true);

        try {
            const supabase = createClient();

            const { error } = await supabase.from("members").insert({
                tontine_id: tontineId,
                full_name: fullName.trim(),
                phone: phone.trim() || null,
                payout_position: nextPosition,
                role: "member",
            });

            if (error?.message?.includes("member_limit")) {
                setMessage(limitMessage);
                setShowUpgrade(true);
                return;
            }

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

            {showUpgrade && (
                <Link
                    href="/billing"
                    className="block rounded border border-green-500/60 p-2 text-center text-sm font-semibold text-green-400"
                >
                    {limitsText[lang].memberLimitLink}
                </Link>
            )}
        </div>
    );
}
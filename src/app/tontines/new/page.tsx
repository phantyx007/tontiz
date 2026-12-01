"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { limitsText } from "@/lib/i18n/limits";
import { billingText } from "@/lib/i18n/billing";
import { PLANS, effectivePlan } from "@/lib/plans";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

export default function NewTontinePage() {
    const router = useRouter();
    const { t, lang } = useLanguage();

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [frequency, setFrequency] = useState("monthly");
    const [startDate, setStartDate] = useState("");
    const [message, setMessage] = useState("");
    const [showUpgrade, setShowUpgrade] = useState(false);
    const [loading, setLoading] = useState(false);

    // Reprend les infos saisies dans le simulateur de la page d'accueil
    useEffect(() => {
        try {
            const raw = localStorage.getItem("tontiz-draft");
            if (!raw) return;
            const draft = JSON.parse(raw);
            if (draft.name) setName(String(draft.name));
            if (draft.amount) setAmount(String(draft.amount));
            if (
                draft.frequency === "weekly" ||
                draft.frequency === "biweekly" ||
                draft.frequency === "monthly"
            ) {
                setFrequency(draft.frequency);
            }
            if (draft.startDate) setStartDate(String(draft.startDate));
        } catch {
            // brouillon illisible : on ignore
        }
    }, []);

    function limitMessage(plan: keyof typeof PLANS) {
        return limitsText[lang].tontineLimit
            .replace("{plan}", billingText[lang].names[plan])
            .replace("{n}", String(PLANS[plan].tontines));
    }

    async function handleSubmit() {
        setMessage("");
        setShowUpgrade(false);

        if (!name || !amount || !startDate) {
            setMessage(t("new.fillAll"));
            return;
        }

        setLoading(true);

        try {
            const supabase = createClient();

            const { data: userData } = await supabase.auth.getUser();
            const user = userData.user;

            if (!user) {
                router.push("/login");
                return;
            }

            // Limite selon le plan (la base de données la vérifie aussi)
            const { data: profile } = await supabase
                .from("profiles")
                .select("plan, plan_expires_at")
                .eq("id", user.id)
                .single();

            const plan = effectivePlan(profile?.plan, profile?.plan_expires_at);

            const { count } = await supabase
                .from("tontines")
                .select("id", { count: "exact", head: true })
                .eq("created_by", user.id);

            if ((count ?? 0) >= PLANS[plan].tontines) {
                setMessage(limitMessage(plan));
                setShowUpgrade(true);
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

            if (error?.message?.includes("tontine_limit")) {
                setMessage(limitMessage(plan));
                setShowUpgrade(true);
                return;
            }

            if (error || !tontine) {
                setMessage(error?.message ?? t("new.createError"));
                return;
            }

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

            try {
                localStorage.removeItem("tontiz-draft");
            } catch {
                // ignoré
            }

            router.push(`/tontines/${tontine.id}`);
            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4">
                <h1 className="text-2xl font-bold">{t("new.title")}</h1>

                <input
                    className={inputClass}
                    placeholder={t("new.name")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className={inputClass}
                    type="number"
                    min="1"
                    placeholder={t("new.amount")}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <select
                    className={inputClass}
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                >
                    <option value="weekly">{t("freq.weekly")}</option>
                    <option value="biweekly">{t("freq.biweekly")}</option>
                    <option value="monthly">{t("freq.monthly")}</option>
                </select>

                <div>
                    <label className="mb-1 block text-sm">{t("new.startDate")}</label>
                    <input
                        className={inputClass}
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
                    {loading ? t("new.creating") : t("new.submit")}
                </button>

                {message && <p className="text-sm text-red-500">{message}</p>}

                {showUpgrade && (
                    <Link
                        href="/billing"
                        className="block rounded border border-green-500/60 p-2 text-center text-sm font-semibold text-green-400"
                    >
                        {limitsText[lang].seePlans}
                    </Link>
                )}

                <Link href="/dashboard" className="block text-sm underline">
                    {t("common.back")}
                </Link>
            </div>
        </main>
    );
}
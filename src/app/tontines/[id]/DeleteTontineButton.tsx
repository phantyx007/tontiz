"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function DeleteTontineButton({
    tontineId,
    tontineName,
}: {
    tontineId: string;
    tontineName: string;
}) {
    const router = useRouter();
    const supabase = createClient();
    const { t } = useLanguage();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleDelete() {
        if (!window.confirm(t("tontine.confirmDelete", { name: tontineName })))
            return;

        setLoading(true);
        setMessage("");

        try {
            const { data, error } = await supabase
                .from("tontines")
                .delete()
                .eq("id", tontineId)
                .select("id");

            if (error || !data || data.length === 0) {
                setMessage(error?.message ?? t("tontine.deleteError"));
                return;
            }

            router.push("/dashboard");
            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-2 rounded border border-red-500/50 p-3">
            <h2 className="font-semibold text-red-400">{t("tontine.dangerTitle")}</h2>
            <button
                onClick={handleDelete}
                disabled={loading}
                className="w-full rounded bg-red-600 p-2 font-semibold text-white disabled:opacity-50"
            >
                {loading ? t("tontine.deleting") : t("tontine.delete")}
            </button>
            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
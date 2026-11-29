"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function ShareButton({
    tontineId,
    tontineName,
    shareToken,
}: {
    tontineId: string;
    tontineName: string;
    shareToken: string;
}) {
    const router = useRouter();
    const { t } = useLanguage();

    const [origin, setOrigin] = useState("");
    const [copied, setCopied] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setOrigin(window.location.origin);
    }, []);

    const url = `${origin}/suivi/${shareToken}`;

    const whatsappLink = `https://wa.me/?text=${encodeURIComponent(
        t("share.message", { name: tontineName, url })
    )}`;

    async function handleCopy() {
        setMessage("");
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setMessage(t("share.copyError"));
        }
    }

    async function handleRegenerate() {
        if (!window.confirm(t("share.confirmRegenerate"))) return;

        setLoading(true);
        setMessage("");

        try {
            const supabase = createClient();
            const { data, error } = await supabase
                .from("tontines")
                .update({ share_token: crypto.randomUUID() })
                .eq("id", tontineId)
                .select("id");

            if (error || !data || data.length === 0) {
                setMessage(error?.message ?? t("share.error"));
                return;
            }

            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-3 rounded border border-green-500/50 p-3">
            <h2 className="font-semibold">{t("share.title")}</h2>
            <p className="text-sm opacity-70">{t("share.text")}</p>

            <input
                readOnly
                value={origin ? url : ""}
                onFocus={(e) => e.target.select()}
                className="w-full rounded border border-gray-400 bg-white p-2 text-xs text-black"
            />

            <div className="grid grid-cols-2 gap-2">
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-green-600 p-2 text-center text-sm font-semibold text-white"
                >
                    {t("share.whatsapp")}
                </a>
                <button
                    onClick={handleCopy}
                    className="rounded border border-white/40 p-2 text-sm font-semibold"
                >
                    {copied ? t("share.copied") : t("share.copy")}
                </button>
            </div>

            <button
                onClick={handleRegenerate}
                disabled={loading}
                className="text-xs underline disabled:opacity-50"
            >
                {t("share.regenerate")}
            </button>

            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
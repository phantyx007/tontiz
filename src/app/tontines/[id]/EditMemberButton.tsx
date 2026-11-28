"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

export default function EditMemberButton({
    memberId,
    currentName,
    currentPhone,
}: {
    memberId: string;
    currentName: string;
    currentPhone: string | null;
}) {
    const router = useRouter();
    const supabase = createClient();
    const { t } = useLanguage();

    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(currentName);
    const [phone, setPhone] = useState(currentPhone ?? "");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSave() {
        if (!name.trim()) {
            setMessage(t("member.nameRequired"));
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const { error } = await supabase
                .from("members")
                .update({ full_name: name.trim(), phone: phone.trim() || null })
                .eq("id", memberId);

            if (error) {
                setMessage(error.message);
                return;
            }

            setEditing(false);
            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    if (!editing) {
        return (
            <button onClick={() => setEditing(true)} className="text-sm underline">
                {t("member.edit")}
            </button>
        );
    }

    return (
        <div className="mt-2 w-full space-y-2">
            <input
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("member.namePh")}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="words"
                spellCheck={false}
            />
            <input
                className={inputClass}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t("member.phonePh")}
            />
            <div className="flex gap-3">
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="rounded bg-green-600 px-3 py-1 text-sm font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "..." : t("member.save")}
                </button>
                <button
                    onClick={() => {
                        setEditing(false);
                        setName(currentName);
                        setPhone(currentPhone ?? "");
                        setMessage("");
                    }}
                    className="text-sm underline"
                >
                    {t("member.cancel")}
                </button>
            </div>
            {message && <p className="text-sm text-red-500">{message}</p>}
        </div>
    );
}
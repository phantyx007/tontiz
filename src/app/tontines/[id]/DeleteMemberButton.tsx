"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function DeleteMemberButton({ memberId }: { memberId: string }) {
    const router = useRouter();
    const supabase = createClient();
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        if (!window.confirm(t("member.confirmDelete"))) return;

        setLoading(true);
        await supabase.from("members").delete().eq("id", memberId);
        setLoading(false);
        router.refresh();
    }

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className="text-sm text-red-500 underline disabled:opacity-50"
        >
            {t("member.delete")}
        </button>
    );
}
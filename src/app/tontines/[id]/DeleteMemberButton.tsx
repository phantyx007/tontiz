"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function DeleteMemberButton({ memberId }: { memberId: string }) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        if (!window.confirm("Supprimer ce membre ?")) return;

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
            Supprimer
        </button>
    );
}
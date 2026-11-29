import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { T } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import NewTontineButton from "./NewTontineButton";

const FREE_TONTINE_LIMIT = 1;

async function DashboardContent() {
    await connection();

    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        redirect("/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", data.user.id)
        .single();

    const { data: tontines } = await supabase
        .from("tontines")
        .select("id, name, contribution_amount, frequency, status, created_by")
        .order("created_at", { ascending: false });

    const ownedCount = (tontines ?? []).filter(
        (t) => t.created_by === data.user.id
    ).length;
    const limitReached = ownedCount >= FREE_TONTINE_LIMIT;

    return (
        <div className="w-full max-w-md space-y-6">
            <h1 className="text-2xl font-bold">
                <T
                    k="dashboard.welcome"
                    vars={{ name: profile?.full_name ?? data.user.email ?? "" }}
                />
            </h1>

            <NewTontineButton limitReached={limitReached} />

            <div className="space-y-3">
                <h2 className="text-lg font-semibold">
                    <T k="dashboard.mine" />
                </h2>

                {!tontines || tontines.length === 0 ? (
                    <p className="text-sm opacity-70">
                        <T k="dashboard.empty" />
                    </p>
                ) : (
                    tontines.map((t) => (
                        <Link
                            key={t.id}
                            href={`/tontines/${t.id}`}
                            className="block rounded border p-3 hover:bg-white/5"
                        >
                            <p className="font-semibold">{t.name}</p>
                            <p className="text-sm opacity-70">
                                {t.contribution_amount.toLocaleString("fr-FR")} FCFA ·{" "}
                                <T k={`freq.${t.frequency}` as TranslationKey} />
                            </p>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Suspense fallback={<p>...</p>}>
                <DashboardContent />
            </Suspense>
        </main>
    );
}
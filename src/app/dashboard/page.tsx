import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { T } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import { PLANS, effectivePlan } from "@/lib/plans";
import NewTontineButton from "./NewTontineButton";

async function DashboardContent() {
    await connection();

    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        redirect("/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, plan, plan_expires_at")
        .eq("id", data.user.id)
        .single();

    const plan = effectivePlan(profile?.plan, profile?.plan_expires_at);
    const tontineLimit = PLANS[plan].tontines;

    const { data: tontines } = await supabase
        .from("tontines")
        .select("id, name, contribution_amount, frequency, status, created_by")
        .order("created_at", { ascending: false });

    const ownedCount = (tontines ?? []).filter(
        (t) => t.created_by === data.user.id
    ).length;
    const limitReached = ownedCount >= tontineLimit;

    return (
        <div className="w-full max-w-md space-y-6">
            <h1 className="text-2xl font-bold">
                <T
                    k="dashboard.welcome"
                    vars={{ name: profile?.full_name ?? data.user.email ?? "" }}
                />
            </h1>

            <NewTontineButton
                limitReached={limitReached}
                plan={plan}
                limit={tontineLimit}
            />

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

            <Link href="/billing" className="block text-center text-sm underline">
                {plan === "free" ? "Plan : Gratuit" : `Plan : ${plan}`} →
            </Link>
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
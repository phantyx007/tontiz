import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const FREQUENCIES: Record<string, string> = {
    weekly: "Chaque semaine",
    biweekly: "Toutes les 2 semaines",
    monthly: "Chaque mois",
};

async function DashboardContent() {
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
        .select("id, name, contribution_amount, frequency, status")
        .order("created_at", { ascending: false });

    return (
        <div className="w-full max-w-md space-y-6">
            <h1 className="text-2xl font-bold">
                Bienvenue {profile?.full_name ?? data.user.email} 👋
            </h1>

            <Link
                href="/tontines/new"
                className="block rounded bg-green-600 p-3 text-center font-semibold text-white"
            >
                + Nouvelle tontine
            </Link>

            <div className="space-y-3">
                <h2 className="text-lg font-semibold">Mes tontines</h2>

                {!tontines || tontines.length === 0 ? (
                    <p className="text-sm opacity-70">
                        Tu n&apos;as pas encore de tontine. Crée la première !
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
                                {FREQUENCIES[t.frequency] ?? t.frequency}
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
            <Suspense fallback={<p>Chargement...</p>}>
                <DashboardContent />
            </Suspense>
        </main>
    );
}
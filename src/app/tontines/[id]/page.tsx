import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AddMemberForm from "./AddMemberForm";
import DeleteMemberButton from "./DeleteMemberButton";

const FREQUENCIES: Record<string, string> = {
    weekly: "Chaque semaine",
    biweekly: "Toutes les 2 semaines",
    monthly: "Chaque mois",
};

async function TontineContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) redirect("/login");

    const { data: tontine } = await supabase
        .from("tontines")
        .select("id, name, contribution_amount, frequency, start_date")
        .eq("id", id)
        .single();

    if (!tontine) notFound();

    const { data: members } = await supabase
        .from("members")
        .select("id, full_name, phone, payout_position, role")
        .eq("tontine_id", id)
        .order("payout_position", { ascending: true });

    const total = (members?.length ?? 0) * tontine.contribution_amount;

    return (
        <div className="w-full max-w-md space-y-6">
            <Link href="/dashboard" className="text-sm underline">
                ← Retour
            </Link>

            <div>
                <h1 className="text-2xl font-bold">{tontine.name}</h1>
                <p className="text-sm opacity-70">
                    {tontine.contribution_amount.toLocaleString("fr-FR")} FCFA ·{" "}
                    {FREQUENCIES[tontine.frequency] ?? tontine.frequency}
                </p>
                <p className="text-sm opacity-70">
                    Cagnotte par tour : {total.toLocaleString("fr-FR")} FCFA
                </p>
            </div>

            <div className="space-y-3">
                <h2 className="text-lg font-semibold">
                    Membres ({members?.length ?? 0})
                </h2>

                {members?.map((m) => (
                    <div
                        key={m.id}
                        className="flex items-center justify-between rounded border p-3"
                    >
                        <div>
                            <p className="font-semibold">
                                {m.payout_position}. {m.full_name}
                                {m.role === "admin" && (
                                    <span className="ml-2 text-xs opacity-60">(admin)</span>
                                )}
                            </p>
                            {m.phone && <p className="text-sm opacity-70">{m.phone}</p>}
                        </div>
                        {m.role !== "admin" && <DeleteMemberButton memberId={m.id} />}
                    </div>
                ))}
            </div>

            <AddMemberForm
                tontineId={tontine.id}
                nextPosition={(members?.length ?? 0) + 1}
            />
        </div>
    );
}

export default function TontinePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Suspense fallback={<p>Chargement...</p>}>
                <TontineContent params={params} />
            </Suspense>
        </main>
    );
}
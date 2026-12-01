import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { T } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import { PLANS, effectivePlan } from "@/lib/plans";
import AddMemberForm from "./AddMemberForm";
import DeleteMemberButton from "./DeleteMemberButton";
import DeleteTontineButton from "./DeleteTontineButton";
import EditMemberButton from "./EditMemberButton";
import GenerateRoundsButton from "./GenerateRoundsButton";
import NewCycleButton from "./NewCycleButton";
import RoundCard from "./RoundCard";
import ShareButton from "./ShareButton";

async function TontineContent({ params }: { params: Promise<{ id: string }> }) {
    await connection();
    const { id } = await params;
    const supabase = await createClient();

    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) redirect("/login");
    const userId = userData.user.id;

    const { data: tontine } = await supabase
        .from("tontines")
        .select(
            "id, name, contribution_amount, frequency, start_date, created_by, share_token"
        )
        .eq("id", id)
        .single();

    if (!tontine) notFound();

    // Plan du créateur de la tontine (lecture serveur uniquement)
    const admin = createAdminClient();
    const { data: ownerProfile } = await admin
        .from("profiles")
        .select("plan, plan_expires_at")
        .eq("id", tontine.created_by)
        .single();

    const ownerPlan = effectivePlan(
        ownerProfile?.plan,
        ownerProfile?.plan_expires_at
    );
    const memberLimit = PLANS[ownerPlan].members;

    const { data: members } = await supabase
        .from("members")
        .select("id, user_id, full_name, phone, payout_position, role")
        .eq("tontine_id", id)
        .order("payout_position", { ascending: true });

    // Propriétaire : créateur de la tontine, ou membre admin lié à ton compte
    const isOwner =
        tontine.created_by === userId ||
        (members ?? []).some((m) => m.user_id === userId && m.role === "admin");

    const { data: rounds } = await supabase
        .from("rounds")
        .select("id, round_number, cycle, due_date, status, beneficiary_id")
        .eq("tontine_id", id)
        .order("round_number", { ascending: true });

    const roundIds = (rounds ?? []).map((r) => r.id);

    const { data: contributions } =
        roundIds.length > 0
            ? await supabase
                .from("contributions")
                .select("id, round_id, member_id, amount, status")
                .in("round_id", roundIds)
            : { data: [] };

    const total = (members?.length ?? 0) * tontine.contribution_amount;

    // Regroupement des tours par cycle
    const allRounds = rounds ?? [];
    const cycles = Array.from(new Set(allRounds.map((r) => r.cycle))).sort(
        (a, b) => a - b
    );
    const lastCycle = cycles.length > 0 ? cycles[cycles.length - 1] : 1;
    const lastCycleRounds = allRounds.filter((r) => r.cycle === lastCycle);
    const lastRound = allRounds[allRounds.length - 1];

    // Le bouton « Nouveau cycle » apparaît quand le cycle est terminé
    const today = new Date().toISOString().slice(0, 10);
    const lastCycleIds = new Set(lastCycleRounds.map((r) => r.id));
    const lastCycleContribs = (contributions ?? []).filter((c) =>
        lastCycleIds.has(c.round_id)
    );
    const allPaid =
        lastCycleContribs.length > 0 &&
        lastCycleContribs.every((c) => c.status === "paid");
    const ended = !!lastRound && lastRound.due_date <= today;
    const canStartNewCycle = isOwner && !!lastRound && (allPaid || ended);

    return (
        <div className="w-full max-w-md space-y-6 py-8">
            <Link href="/dashboard" className="text-sm underline">
                <T k="common.back" />
            </Link>

            <div>
                <h1 className="text-2xl font-bold">{tontine.name}</h1>
                <p className="text-sm opacity-70">
                    {tontine.contribution_amount.toLocaleString("fr-FR")} FCFA ·{" "}
                    <T k={`freq.${tontine.frequency}` as TranslationKey} />
                </p>
                <p className="text-sm opacity-70">
                    <T
                        k="detail.perRound"
                        vars={{ amount: total.toLocaleString("fr-FR") }}
                    />
                </p>
            </div>

            {isOwner && tontine.share_token && (
                <ShareButton
                    tontineId={tontine.id}
                    tontineName={tontine.name}
                    shareToken={tontine.share_token}
                />
            )}

            <div className="space-y-3">
                <h2 className="text-lg font-semibold">
                    <T k="members.title" vars={{ n: members?.length ?? 0 }} />
                </h2>

                {members?.map((m) => (
                    <div key={m.id} className="rounded border p-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">
                                    {m.payout_position}. {m.full_name}
                                    {m.role === "admin" && (
                                        <span className="ml-2 text-xs opacity-60">
                                            <T k="member.admin" />
                                        </span>
                                    )}
                                </p>
                                {m.phone && <p className="text-sm opacity-70">{m.phone}</p>}
                            </div>
                            <div className="flex gap-3">
                                <EditMemberButton
                                    memberId={m.id}
                                    currentName={m.full_name}
                                    currentPhone={m.phone}
                                />
                                {m.role !== "admin" && <DeleteMemberButton memberId={m.id} />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {allRounds.length === 0 ? (
                <GenerateRoundsButton
                    tontineId={tontine.id}
                    startDate={tontine.start_date}
                    frequency={tontine.frequency}
                    amount={tontine.contribution_amount}
                    members={(members ?? []).map((m) => ({
                        id: m.id,
                        payout_position: m.payout_position ?? 0,
                    }))}
                />
            ) : (
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold">
                        <T k="rounds.title" />
                    </h2>

                    {cycles.map((cycle) => {
                        const cycleRounds = allRounds.filter((r) => r.cycle === cycle);

                        return (
                            <div key={cycle} className="space-y-3">
                                <h3 className="font-semibold text-green-400">
                                    <T k="cycle.title" vars={{ n: cycle }} />
                                </h3>

                                {cycleRounds.map((r, index) => {
                                    const beneficiary = members?.find(
                                        (m) => m.id === r.beneficiary_id
                                    );

                                    const roundContributions = (contributions ?? [])
                                        .filter((c) => c.round_id === r.id)
                                        .map((c) => {
                                            const member = members?.find((m) => m.id === c.member_id);
                                            return {
                                                id: c.id,
                                                memberName: member?.full_name ?? "?",
                                                phone: member?.phone ?? null,
                                                amount: c.amount,
                                                status: c.status,
                                            };
                                        });

                                    return (
                                        <RoundCard
                                            key={r.id}
                                            tontineName={tontine.name}
                                            roundNumber={index + 1}
                                            beneficiaryName={beneficiary?.full_name ?? "?"}
                                            dueDate={r.due_date}
                                            roundStatus={r.status}
                                            contributions={roundContributions}
                                        />
                                    );
                                })}
                            </div>
                        );
                    })}

                    {canStartNewCycle && lastRound && (
                        <NewCycleButton
                            tontineId={tontine.id}
                            frequency={tontine.frequency}
                            amount={tontine.contribution_amount}
                            members={(members ?? []).map((m) => ({
                                id: m.id,
                                payout_position: m.payout_position ?? 0,
                            }))}
                            lastRoundNumber={lastRound.round_number}
                            lastDueDate={lastRound.due_date}
                            lastCycle={lastCycle}
                        />
                    )}
                </div>
            )}

            <AddMemberForm
                tontineId={tontine.id}
                nextPosition={(members?.length ?? 0) + 1}
                memberLimit={memberLimit}
                plan={ownerPlan}
            />

            {isOwner && (
                <DeleteTontineButton
                    tontineId={tontine.id}
                    tontineName={tontine.name}
                />
            )}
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
            <Suspense fallback={<p>...</p>}>
                <TontineContent params={params} />
            </Suspense>
        </main>
    );
}
import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { T } from "@/lib/i18n/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n/dictionary";
import AddMemberForm from "./AddMemberForm";
import DeleteMemberButton from "./DeleteMemberButton";
import DeleteTontineButton from "./DeleteTontineButton";
import EditMemberButton from "./EditMemberButton";
import GenerateRoundsButton from "./GenerateRoundsButton";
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
        .select("id, round_number, due_date, status, beneficiary_id")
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

            {!rounds || rounds.length === 0 ? (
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
                <div className="space-y-3">
                    <h2 className="text-lg font-semibold">
                        <T k="rounds.title" />
                    </h2>
                    {rounds.map((r) => {
                        const beneficiary = members?.find((m) => m.id === r.beneficiary_id);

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
                                roundNumber={r.round_number}
                                beneficiaryName={beneficiary?.full_name ?? "?"}
                                dueDate={r.due_date}
                                roundStatus={r.status}
                                contributions={roundContributions}
                            />
                        );
                    })}
                </div>
            )}

            <AddMemberForm
                tontineId={tontine.id}
                nextPosition={(members?.length ?? 0) + 1}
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
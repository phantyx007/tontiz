import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { effectivePlan } from "@/lib/plans";
import BillingClient from "./BillingClient";

async function Content() {
    await connection();

    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("plan, plan_expires_at")
        .eq("id", userData.user.id)
        .single();

    const plan = effectivePlan(profile?.plan, profile?.plan_expires_at);

    return (
        <BillingClient plan={plan} expiresAt={profile?.plan_expires_at ?? null} />
    );
}

export default function BillingPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Suspense fallback={<p>...</p>}>
                <Content />
            </Suspense>
        </main>
    );
}
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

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

    return (
        <div className="space-y-2 text-center">
            <h1 className="text-2xl font-bold">
                Bienvenue {profile?.full_name ?? data.user.email} 👋
            </h1>
            <p>Ton tableau de bord Tontiz est prêt.</p>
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
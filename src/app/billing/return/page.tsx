import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { activateOrder, type OrderResult } from "@/lib/billing";
import ReturnView from "./ReturnView";

const UUID =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function Content({
    searchParams,
}: {
    searchParams: Promise<{ order?: string }>;
}) {
    await connection();
    const { order } = await searchParams;

    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) redirect("/login");

    let result: OrderResult = "failed";

    if (order && UUID.test(order)) {
        // La commande doit appartenir à l'utilisateur connecté
        const admin = createAdminClient();
        const { data: row } = await admin
            .from("orders")
            .select("id")
            .eq("id", order)
            .eq("user_id", userData.user.id)
            .single();

        if (row) {
            try {
                result = await activateOrder(row.id);
            } catch (e) {
                console.error("return verify", e);
                result = "pending";
            }
        }
    }

    return <ReturnView result={result} />;
}

export default function ReturnPage({
    searchParams,
}: {
    searchParams: Promise<{ order?: string }>;
}) {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Suspense fallback={<p>...</p>}>
                <Content searchParams={searchParams} />
            </Suspense>
        </main>
    );
}
import { Suspense } from "react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import PublicView, { type PublicData } from "./PublicView";

const UUID =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function Content({ params }: { params: Promise<{ token: string }> }) {
    await connection();
    const { token } = await params;

    let data: PublicData | null = null;

    if (UUID.test(token)) {
        const supabase = await createClient();
        const { data: result } = await supabase.rpc("get_public_tontine", {
            p_token: token,
        });
        data = (result as PublicData | null) ?? null;
    }

    return <PublicView data={data} />;
}

export default function SuiviPage({
    params,
}: {
    params: Promise<{ token: string }>;
}) {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Suspense fallback={<p>...</p>}>
                <Content params={params} />
            </Suspense>
        </main>
    );
}
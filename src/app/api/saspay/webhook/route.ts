import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyWebhook } from "@/lib/saspay";
import { activateOrder } from "@/lib/billing";

const UUID =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
    const secret = process.env.SASPAY_WEBHOOK_SECRET;
    if (!secret) {
        return NextResponse.json({ error: "config" }, { status: 500 });
    }

    // Corps brut : la signature se calcule dessus, pas sur un JSON re-sérialisé
    const raw = await request.text();

    const valid = verifyWebhook(
        raw,
        request.headers.get("x-webhook-signature"),
        request.headers.get("x-webhook-timestamp"),
        secret
    );

    if (!valid) {
        return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
    }

    let event: any;
    try {
        event = JSON.parse(raw);
    } catch {
        return NextResponse.json({ received: true });
    }

    if (event?.event !== "transaction.success") {
        return NextResponse.json({ received: true });
    }

    try {
        const data = event.data ?? {};
        const admin = createAdminClient();
        let orderId: string | null = null;

        const metaId = data.metadata?.order_id;
        if (typeof metaId === "string" && UUID.test(metaId)) {
            orderId = metaId;
        } else {
            // Repli : retrouver la commande par l'identifiant de session
            const candidates = [
                data.checkout_session_id,
                data.checkout_session,
                data.session_id,
                data.checkout_id,
                data.id,
            ]
                .filter((v) => v !== undefined && v !== null)
                .map(String);

            if (candidates.length > 0) {
                const { data: found } = await admin
                    .from("orders")
                    .select("id")
                    .in("checkout_id", candidates)
                    .limit(1);
                orderId = found?.[0]?.id ?? null;
            }
        }

        if (orderId) {
            // activateOrder revérifie le statut chez SasPay avant d'activer
            await activateOrder(orderId);
        } else {
            console.warn("Webhook sans commande reconnue", raw);
        }
    } catch (e) {
        console.error("webhook error", e);
    }

    return NextResponse.json({ received: true });
}
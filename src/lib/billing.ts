import { createAdminClient } from "@/lib/supabase/admin";
import { getCheckoutStatus } from "@/lib/saspay";
import { PLAN_DAYS } from "@/lib/plans";

export type OrderResult = "paid" | "pending" | "failed";

// Vérifie le paiement chez SasPay et active le plan, une seule fois
export async function activateOrder(orderId: string): Promise<OrderResult> {
    const admin = createAdminClient();

    const { data: order } = await admin
        .from("orders")
        .select("id, user_id, plan, status, checkout_id")
        .eq("id", orderId)
        .single();

    if (!order) return "failed";
    if (order.status === "paid") return "paid";
    if (!order.checkout_id) return "pending";

    const status = await getCheckoutStatus(order.checkout_id);

    if (status === "FAILED") {
        await admin
            .from("orders")
            .update({ status: "failed" })
            .eq("id", order.id)
            .eq("status", "pending");
        return "failed";
    }

    if (status !== "SUCCESS") return "pending";

    // Passage pending -> paid : une seule requête peut réussir (pas de double livraison)
    const { data: updated } = await admin
        .from("orders")
        .update({ status: "paid", paid_at: new Date().toISOString() })
        .eq("id", order.id)
        .eq("status", "pending")
        .select("id");

    if (!updated || updated.length === 0) return "paid";

    const { data: profile } = await admin
        .from("profiles")
        .select("plan, plan_expires_at")
        .eq("id", order.user_id)
        .single();

    const now = Date.now();
    const currentEnd = profile?.plan_expires_at
        ? new Date(profile.plan_expires_at).getTime()
        : 0;

    // Même plan encore actif : on prolonge. Sinon on repart d'aujourd'hui.
    const start =
        profile?.plan === order.plan && currentEnd > now ? currentEnd : now;
    const newEnd = new Date(start + PLAN_DAYS * 24 * 60 * 60 * 1000);

    await admin
        .from("profiles")
        .update({ plan: order.plan, plan_expires_at: newEnd.toISOString() })
        .eq("id", order.user_id);

    return "paid";
}
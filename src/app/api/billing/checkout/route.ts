import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createCheckout } from "@/lib/saspay";
import { PLANS, isPaidPlan } from "@/lib/plans";

export async function POST(request: Request) {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;

    if (!user) {
        return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    let plan: unknown;
    try {
        plan = (await request.json()).plan;
    } catch {
        return NextResponse.json({ error: "bad_request" }, { status: 400 });
    }

    if (!isPaidPlan(plan)) {
        return NextResponse.json({ error: "bad_plan" }, { status: 400 });
    }

    const appUrl = process.env.APP_URL;
    if (!appUrl) {
        return NextResponse.json({ error: "config" }, { status: 500 });
    }

    // Le prix vient du serveur, jamais du navigateur
    const amount = PLANS[plan].price;
    const admin = createAdminClient();

    const { data: order, error } = await admin
        .from("orders")
        .insert({ user_id: user.id, plan, amount })
        .select("id")
        .single();

    if (error || !order) {
        console.error("order insert", error);
        return NextResponse.json({ error: "order" }, { status: 500 });
    }

    try {
        const checkout = await createCheckout({
            orderId: order.id,
            amount,
            description: `Tontiz ${plan} - 30 jours`,
            email: user.email ?? "",
            name: user.user_metadata?.full_name ?? user.email ?? "Client Tontiz",
            returnUrl: `${appUrl}/billing/return?order=${order.id}`,
        });

        await admin
            .from("orders")
            .update({ checkout_id: checkout.id })
            .eq("id", order.id);

        return NextResponse.json({ url: checkout.checkoutUrl });
    } catch (e) {
        console.error("checkout", e);
        await admin.from("orders").update({ status: "failed" }).eq("id", order.id);
        return NextResponse.json({ error: "provider" }, { status: 502 });
    }
}
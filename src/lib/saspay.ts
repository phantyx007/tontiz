import { createHmac, timingSafeEqual } from "crypto";

const BASE = "https://api.saspay.me/api/v1";

function apiKey() {
    const key = process.env.SASPAY_API_KEY;
    if (!key) throw new Error("SASPAY_API_KEY manquante");
    return key;
}

// Les réponses réussies sont enveloppées dans { success, data }
function unwrap(json: any) {
    return json?.data ?? json;
}

export async function createCheckout(params: {
    orderId: string;
    amount: number;
    description: string;
    email: string;
    name: string;
    returnUrl: string;
}): Promise<{ id: string; checkoutUrl: string }> {
    const res = await fetch(`${BASE}/checkout-sessions/`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey()}`,
            "Content-Type": "application/json",
            "Idempotency-Key": params.orderId,
        },
        body: JSON.stringify({
            amount: params.amount.toFixed(2), // montant en chaîne décimale
            currency: "XOF",
            description: params.description,
            customer_email: params.email,
            customer_name: params.name,
            return_url: params.returnUrl,
            metadata: { order_id: params.orderId },
        }),
    });

    const json = await res.json().catch(() => null);

    if (!res.ok) {
        console.error("SasPay checkout error", res.status, JSON.stringify(json));
        throw new Error(`SasPay ${res.status}`);
    }

    const data = unwrap(json);
    const id = data?.id ? String(data.id) : "";
    const checkoutUrl = data?.checkout_url ? String(data.checkout_url) : "";

    if (!id || !checkoutUrl) {
        console.error("SasPay réponse inattendue", JSON.stringify(json));
        throw new Error("Réponse SasPay inattendue");
    }

    return { id, checkoutUrl };
}

// Statut réel de la session : seule la valeur SUCCESS autorise la livraison
export async function getCheckoutStatus(checkoutId: string): Promise<string> {
    const res = await fetch(
        `${BASE}/checkout-sessions/${encodeURIComponent(checkoutId)}/status/`,
        { headers: { Authorization: `Bearer ${apiKey()}` }, cache: "no-store" }
    );

    const json = await res.json().catch(() => null);

    if (!res.ok) {
        console.error("SasPay status error", res.status, JSON.stringify(json));
        throw new Error(`SasPay ${res.status}`);
    }

    const data = unwrap(json);
    console.log("SasPay status response", JSON.stringify(json));

    return String(data?.status ?? "").toUpperCase();
}

// Vérification de la signature : corps brut + timestamp, HMAC SHA-256
export function verifyWebhook(
    rawBody: string,
    signature: string | null,
    timestamp: string | null,
    secret: string
): boolean {
    if (!signature || !timestamp) return false;

    const ts = Number(timestamp);
    if (!Number.isFinite(ts)) return false;
    if (Math.abs(Date.now() / 1000 - ts) > 300) return false;

    const expected = createHmac("sha256", secret)
        .update(`${timestamp}.${rawBody}`)
        .digest("hex");

    const a = Buffer.from(expected);
    const b = Buffer.from(signature.toLowerCase());
    if (a.length !== b.length) return false;

    return timingSafeEqual(a, b);
}
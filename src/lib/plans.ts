export type PlanId = "free" | "pro" | "standard" | "premium";
export type PaidPlan = Exclude<PlanId, "free">;

// Prix réellement facturés (décidés par le serveur)
export const PLANS: Record<
    PlanId,
    { price: number; tontines: number; members: number }
> = {
    free: { price: 0, tontines: 1, members: 5 },
    pro: { price: 2000, tontines: 3, members: 30 },
    standard: { price: 5000, tontines: 10, members: 100 },
    premium: { price: 15000, tontines: 50, members: 500 },
};

// Prix normal affiché barré pendant l'offre de lancement (affichage seulement).
// Mets null pour ne rien afficher. Ne mets qu'un prix que tu appliqueras vraiment.
export const REGULAR_PRICE: Record<PaidPlan, number | null> = {
    pro: 3000,
    standard: 7500,
    premium: 25000, // 15 000 = -40 %
};

export const PAID_PLANS: PaidPlan[] = ["pro", "standard", "premium"];

export const PLAN_DAYS = 30;

export function isPaidPlan(value: unknown): value is PaidPlan {
    return typeof value === "string" && PAID_PLANS.includes(value as PaidPlan);
}

// Plan réellement actif : un plan expiré redevient « free »
export function effectivePlan(
    plan: string | null | undefined,
    expiresAt: string | null | undefined
): PlanId {
    if (!plan || plan === "free") return "free";
    if (!expiresAt || new Date(expiresAt).getTime() < Date.now()) return "free";
    return (plan as PlanId) in PLANS ? (plan as PlanId) : "free";
}
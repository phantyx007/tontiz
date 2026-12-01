import { createClient } from "@supabase/supabase-js";

// Client serveur avec la clé secrète : ne jamais importer dans un composant client
export function createAdminClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !key) {
        throw new Error("Variables Supabase serveur manquantes");
    }

    return createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
    });
}
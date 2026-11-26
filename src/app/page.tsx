import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function SupabaseStatus() {
  const supabase = await createClient();
  const { error } = await supabase.auth.getSession();

  return (
    <p className="text-xl">
      {error
        ? `Erreur : ${error.message}`
        : "Tontiz est connecté à Supabase ✅"}
    </p>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <Suspense fallback={<p className="text-xl">Connexion en cours...</p>}>
        <SupabaseStatus />
      </Suspense>
    </main>
  );
}
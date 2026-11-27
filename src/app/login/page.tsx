"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
    const router = useRouter();
    const supabase = createClient();

    const [mode, setMode] = useState<"login" | "signup">("login");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit() {
        setLoading(true);
        setMessage("");

        if (mode === "signup") {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: { data: { full_name: fullName } },
            });
            if (error) {
                setMessage(error.message);
                setLoading(false);
                return;
            }
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) {
                setMessage(error.message);
                setLoading(false);
                return;
            }
        }

        router.push("/dashboard");
        router.refresh();
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4">
                <h1 className="text-2xl font-bold">
                    {mode === "login" ? "Connexion à Tontiz" : "Créer un compte Tontiz"}
                </h1>

                {mode === "signup" && (
                    <input
                        className="w-full rounded border p-2 text-black"
                        placeholder="Nom complet"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                )}

                <input
                    className="w-full rounded border p-2 text-black"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="w-full rounded border p-2 text-black"
                    type="password"
                    placeholder="Mot de passe (6 caractères minimum)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full rounded bg-green-600 p-2 font-semibold text-white disabled:opacity-50"
                >
                    {loading
                        ? "Patiente..."
                        : mode === "login"
                            ? "Se connecter"
                            : "S'inscrire"}
                </button>

                {message && <p className="text-sm text-red-500">{message}</p>}

                <button
                    onClick={() => setMode(mode === "login" ? "signup" : "login")}
                    className="text-sm underline"
                >
                    {mode === "login"
                        ? "Pas de compte ? Créer un compte"
                        : "Déjà un compte ? Se connecter"}
                </button>
            </div>
        </main>
    );
}
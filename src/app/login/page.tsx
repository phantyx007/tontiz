"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const inputClass =
    "w-full rounded border border-gray-400 bg-white p-2 text-black placeholder:text-gray-500";

export default function LoginPage() {
    const router = useRouter();
    const { t } = useLanguage();

    const [mode, setMode] = useState<"login" | "signup">("login");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit() {
        setLoading(true);
        setMessage("");

        try {
            // Le client est créé ici, au moment du clic (pas pendant le build)
            const supabase = createClient();

            const result =
                mode === "signup"
                    ? await supabase.auth.signUp({
                        email,
                        password,
                        options: { data: { full_name: fullName } },
                    })
                    : await supabase.auth.signInWithPassword({ email, password });

            if (result.error) {
                setMessage(result.error.message);
                return;
            }

            let hasDraft = false;
            try {
                hasDraft = !!localStorage.getItem("tontiz-draft");
            } catch {
                // ignoré
            }

            router.push(hasDraft ? "/tontines/new" : "/dashboard");
            router.refresh();
        } catch {
            setMessage(t("error.server"));
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4">
                <h1 className="text-2xl font-bold">
                    {mode === "login" ? t("login.title") : t("signup.title")}
                </h1>

                {mode === "signup" && (
                    <input
                        className={inputClass}
                        placeholder={t("login.fullName")}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="words"
                        spellCheck={false}
                    />
                )}

                <input
                    className={inputClass}
                    type="email"
                    placeholder={t("login.email")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <div className="relative">
                    <input
                        className={`${inputClass} pr-12`}
                        type={showPassword ? "text" : "password"}
                        placeholder={t("login.password")}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? t("login.hide") : t("login.show")}
                        title={showPassword ? t("login.hide") : t("login.show")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-xl text-gray-700"
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full rounded bg-green-600 p-2 font-semibold text-white disabled:opacity-50"
                >
                    {loading
                        ? t("login.wait")
                        : mode === "login"
                            ? t("login.submit")
                            : t("signup.submit")}
                </button>

                {message && <p className="text-sm text-red-500">{message}</p>}

                <button
                    onClick={() => setMode(mode === "login" ? "signup" : "login")}
                    className="text-sm underline"
                >
                    {mode === "login" ? t("login.toSignup") : t("signup.toLogin")}
                </button>
            </div>
        </main>
    );
}
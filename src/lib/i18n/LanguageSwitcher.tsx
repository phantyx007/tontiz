"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
    const { lang, setLang } = useLanguage();

    const base = "px-3 py-1 text-sm font-semibold";
    const active = "bg-green-600 text-white";
    const inactive = "bg-white text-black";

    return (
        <div className="fixed right-3 top-3 z-50 flex overflow-hidden rounded border border-gray-400">
            <button
                onClick={() => setLang("fr")}
                className={`${base} ${lang === "fr" ? active : inactive}`}
            >
                FR
            </button>
            <button
                onClick={() => setLang("en")}
                className={`${base} ${lang === "en" ? active : inactive}`}
            >
                EN
            </button>
        </div>
    );
}
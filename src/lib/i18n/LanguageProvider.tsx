"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { dictionary, type Lang, type TranslationKey } from "./dictionary";

type Vars = Record<string, string | number>;

type LanguageContextType = {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (key: TranslationKey, vars?: Vars) => string;
};

function translate(lang: Lang, key: TranslationKey, vars?: Vars): string {
    let text: string = dictionary[lang][key];
    if (vars) {
        for (const [name, value] of Object.entries(vars)) {
            text = text.split(`{${name}}`).join(String(value));
        }
    }
    return text;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: "fr",
    setLang: () => { },
    t: (key, vars) => translate("fr", key, vars),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<Lang>("fr");

    useEffect(() => {
        try {
            const saved = localStorage.getItem("tontiz-lang");
            if (saved === "fr" || saved === "en") setLangState(saved);
        } catch {
            // stockage indisponible : on garde le français
        }
    }, []);

    function setLang(newLang: Lang) {
        setLangState(newLang);
        try {
            localStorage.setItem("tontiz-lang", newLang);
        } catch {
            // ignoré
        }
    }

    function t(key: TranslationKey, vars?: Vars) {
        return translate(lang, key, vars);
    }

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}

// Texte traduit, utilisable dans les pages serveur
export function T({ k, vars }: { k: TranslationKey; vars?: Vars }) {
    const { t } = useLanguage();
    return <>{t(k, vars)}</>;
}

// Date formatée selon la langue choisie (calculée dans le navigateur)
export function D({ value }: { value: string }) {
    const { lang } = useLanguage();
    const [text, setText] = useState("");

    useEffect(() => {
        setText(
            new Date(value + "T00:00:00").toLocaleDateString(
                lang === "fr" ? "fr-FR" : "en-GB"
            )
        );
    }, [value, lang]);

    return <>{text}</>;
}
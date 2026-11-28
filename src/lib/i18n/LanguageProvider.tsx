"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { dictionary, type Lang, type TranslationKey } from "./dictionary";

type LanguageContextType = {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType>({
    lang: "fr",
    setLang: () => { },
    t: (key) => dictionary.fr[key],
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

    function t(key: TranslationKey) {
        return dictionary[lang][key];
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

// Petit composant pour traduire du texte dans les pages serveur
export function T({ k }: { k: TranslationKey }) {
    const { t } = useLanguage();
    return <>{t(k)}</>;
}
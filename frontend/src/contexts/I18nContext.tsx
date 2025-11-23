"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import enTranslations from "@/locales/en.json";
import ptTranslations from "@/locales/pt.json";

type Locale = "en" | "pt";
type Translations = typeof enTranslations;

interface I18nContextType {
    locale: Locale;
    t: Translations;
    setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const translations: Record<Locale, Translations> = {
    en: enTranslations,
    pt: ptTranslations,
};

export function I18nProvider({ children }: { children: ReactNode }) {
    const searchParams = useSearchParams();
    const [locale, setLocaleState] = useState<Locale>("pt");

    useEffect(() => {
        // Check URL parameter
        const langParam = searchParams.get("lang") as Locale | null;

        // Check localStorage
        const storedLang = localStorage.getItem("portfolio-language") as Locale | null;

        // Priority: URL > localStorage > default (pt)
        const initialLang = langParam || storedLang || "pt";

        if (initialLang === "en" || initialLang === "pt") {
            setLocaleState(initialLang);
            localStorage.setItem("portfolio-language", initialLang);
        }
    }, [searchParams]);

    const setLocale = (newLocale: Locale) => {
        setLocaleState(newLocale);
        localStorage.setItem("portfolio-language", newLocale);
    };

    return (
        <I18nContext.Provider value={{ locale, t: translations[locale], setLocale }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within I18nProvider");
    }
    return context;
}

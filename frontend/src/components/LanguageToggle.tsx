"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/contexts/I18nContext";
import { useEffect, useState } from "react";

export default function LanguageToggle() {
    const { locale, setLocale } = useI18n();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const toggleLanguage = () => {
        const newLocale = locale === 'pt' ? 'en' : 'pt';
        setLocale(newLocale);
    };

    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleLanguage}
            className="fixed left-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-200 bg-white/80 text-slate-900 backdrop-blur-xl transition-all hover:border-cyan-500 dark:border-slate-700 dark:bg-black/80 dark:text-white"
            aria-label="Toggle language"
        >
            <span className="text-sm font-bold">
                {locale === 'pt' ? 'EN' : 'PT'}
            </span>
        </motion.button>
    );
}

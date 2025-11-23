"use client";

import { Suspense } from "react";
import { I18nProvider } from "@/contexts/I18nContext";

export function I18nWrapper({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <I18nProvider>{children}</I18nProvider>
        </Suspense>
    );
}

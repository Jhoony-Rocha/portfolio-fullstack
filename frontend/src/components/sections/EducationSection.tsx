"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

export default function EducationSection() {
    const { t } = useI18n();

    const education = [
        {
            institution: t.education.items.analysis.institution,
            degree: t.education.items.analysis.degree,
            period: t.education.items.analysis.period,
            description: t.education.items.analysis.description,
        },

    ];

    return (
        <section id="education" className="relative flex min-h-screen items-center justify-center py-32" style={{ scrollSnapAlign: "start" }}>
            <div className="max-w-6xl px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center text-5xl font-black text-foreground md:text-6xl"
                >
                    {t.education.title}
                </motion.h2>

                <div className="flex justify-center">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group w-full max-w-2xl rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-8 backdrop-blur-xl transition-all hover:border-cyan-500/50"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <div className="rounded-lg bg-cyan-500/10 p-3">
                                    <GraduationCap className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                                    <p className="text-sm text-cyan-600 dark:text-cyan-400">{edu.institution}</p>
                                </div>
                            </div>

                            <p className="mb-3 text-sm text-muted-foreground">{edu.period}</p>
                            <p className="text-muted-foreground">{edu.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

export default function Experience() {
    const { t } = useI18n();

    const experiences = [
        {
            company: "DGMAX Interactive",
            role: t.experience.companies.dgmax.role,
            period: t.experience.companies.dgmax.period,
            description: t.experience.companies.dgmax.description,
            technologies: ["Angular", "RxJS", "NgRx", "Node.js", "NestJS", "Java Spring", "PostgreSQL", "MySQL", "Firebase", "Docker", "CI/CD"],
        },
        {
            company: "Trevisan Escola de Negócios",
            role: t.experience.companies.trevisan.role,
            period: t.experience.companies.trevisan.period,
            description: t.experience.companies.trevisan.description,
            technologies: ["Windows", "Linux", "Technical Support", "Hardware", "Software", "IT Infrastructure"],
        },
        {
            company: "Locaweb",
            role: t.experience.companies.locaweb.role,
            period: t.experience.companies.locaweb.period,
            description: t.experience.companies.locaweb.description,
            technologies: ["Linux LDAP", "Technical Support", "Database", "Troubleshooting", "Incident Management"],
        },
    ];

    return (
        <section id="experience" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-blue-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }}>
            <div className="max-w-5xl px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center text-5xl font-black text-foreground md:text-6xl"
                >
                    {t.experience.title}
                    <br />
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                        {t.experience.subtitle}
                    </span>
                </motion.h2>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent md:left-1/2" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative mb-16 flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-8 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 ring-4 ring-background md:left-1/2 md:-translate-x-1/2">
                                <div className="h-2 w-2 rounded-full bg-white" />
                            </div>

                            {/* Content Card */}
                            <div className={`ml-20 w-full md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}>
                                <div className="group rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/50">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="rounded-lg bg-cyan-500/10 p-2">
                                            <Briefcase className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                                            <p className="text-sm text-cyan-600 dark:text-cyan-400">{exp.company}</p>
                                        </div>
                                    </div>

                                    <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        <span>{exp.period}</span>
                                    </div>

                                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border-0 bg-cyan-600 px-3 py-1 text-xs text-white dark:border dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, Rocket, Sparkles, Zap, Mail, Github, Linkedin, Download, ExternalLink, Eye } from "lucide-react";
import Experience from "@/components/sections/Experience";
import EducationSection from "@/components/sections/EducationSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import Chatbot from "@/components/Chatbot";
import ContactFormSection from "@/components/sections/ContactFormSection";
import BlogSection from "@/components/sections/BlogSection";
import Navbar from "@/components/Navbar";
import ProjectModal from "@/components/ProjectModal";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { useI18n } from "@/contexts/I18nContext";

export default function PortfolioPage() {
    const { t } = useI18n();
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (project: any) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const bgY = useTransform(scrollYProgress, [0, 1], [0, -200]);

    const skills = [
        { name: "Angular", icon: Rocket, level: t.skills.levels.advanced },
        { name: "RxJS & NgRx", icon: Zap, level: t.skills.levels.advanced },
        { name: "TypeScript", icon: Code2, level: t.skills.levels.advanced },
        { name: "Node.js", icon: Sparkles, level: t.skills.levels.advanced },
        { name: "NestJS", icon: Rocket, level: t.skills.levels.advanced },
        { name: "Java Spring", icon: Zap, level: t.skills.levels.intermediate },
        { name: "PostgreSQL", icon: Code2, level: t.skills.levels.advanced },
        { name: "Docker & CI/CD", icon: Sparkles, level: t.skills.levels.intermediate },
    ];

    const projects = [
        {
            title: t.projects.items.star4.title,
            desc: t.projects.items.star4.description,
            fullDescription: t.projects.items.star4.fullDescription,
            features: t.projects.items.star4.features,
            technologies: t.projects.items.star4.technologies,
            challenges: t.projects.items.star4.challenges,
            solutions: t.projects.items.star4.solutions,
            screenshots: t.projects.items.star4.screenshots,
            liveUrl: t.projects.items.star4.liveUrl,
            githubUrl: t.projects.items.star4.githubUrl,
            tech: ["Next.js", "TypeScript", "Tailwind CSS"],
            link: "https://star4engenharia.com.br",
            cta: t.projects.items.star4.cta
        },
        {
            title: t.projects.items.portfolio.title,
            desc: t.projects.items.portfolio.description,
            fullDescription: t.projects.items.portfolio.fullDescription,
            features: t.projects.items.portfolio.features,
            technologies: t.projects.items.portfolio.technologies,
            challenges: t.projects.items.portfolio.challenges,
            solutions: t.projects.items.portfolio.solutions,
            screenshots: t.projects.items.portfolio.screenshots,
            liveUrl: t.projects.items.portfolio.liveUrl,
            githubUrl: t.projects.items.portfolio.githubUrl,
            tech: ["Next.js", "Java", "PostgreSQL"],
            link: "#"
        },
    ];

    return (
        <div ref={containerRef} className="relative bg-background" style={{ scrollSnapType: "y mandatory" }}>
            {/* Navigation */}
            <Navbar />
            <LanguageToggle />
            <ThemeToggle />

            {/* Progress Indicator */}
            <div className="fixed right-6 top-1/2 z-50 h-32 w-1 -translate-y-1/2 rounded-full bg-slate-800">
                <motion.div
                    style={{ scaleY: scrollYProgress }}
                    className="h-full w-full origin-top rounded-full bg-gradient-to-b from-cyan-500 to-blue-500"
                />
            </div>

            {/* Background Stars */}
            <motion.div
                style={{ y: bgY }}
                className="pointer-events-none fixed inset-0 opacity-20"
            >
                {[...Array(30)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute h-1 w-1 rounded-full bg-cyan-400"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 200}%`,
                        }}
                    />
                ))}
            </motion.div>

            {/* Scene 1: Hero */}
            <section id="hero" className="relative flex h-screen items-center justify-center" style={{ scrollSnapAlign: "start" }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1 }}
                        className="mb-8 inline-block rounded-full border-0 bg-cyan-600 px-6 py-2 backdrop-blur-xl dark:border dark:border-cyan-500/30 dark:bg-cyan-500/10"
                    >
                        <p className="text-sm font-medium text-white dark:text-cyan-400">{t.hero.badge}</p>
                    </motion.div>

                    <h1 className="mb-6 text-7xl font-black text-foreground md:text-9xl">
                        Jhonatas
                        <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            Rocha
                        </span>
                    </h1>

                    <p className="mx-auto mb-12 max-w-2xl text-xl text-muted-foreground">
                        {t.hero.tagline}
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contato"
                            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-4 font-bold text-white shadow-2xl shadow-cyan-500/50"
                        >
                            <Mail className="h-5 w-5" />
                            {t.hero.cta.contact}
                        </motion.a>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/cv.pdf"
                            download
                            className="flex items-center gap-2 rounded-full border-2 border-border bg-card/50 px-8 py-4 font-bold text-foreground backdrop-blur-xl transition-all hover:border-cyan-500"
                        >
                            <Download className="h-5 w-5" />
                            {t.hero.cta.cv}
                        </motion.a>
                    </div>
                </motion.div>
            </section>

            {/* Scene 2: About */}
            <section id="about" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-purple-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-5xl px-8"
                >
                    <div className="grid gap-12 md:grid-cols-2">
                        <div className="flex items-center justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-20 blur-3xl" />
                                <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-cyan-500/30 bg-gradient-to-br from-slate-800 to-slate-900">
                                    <div className="flex h-full items-center justify-center text-8xl">
                                        👨‍💻
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center">
                            <h2 className="mb-6 text-5xl font-black text-foreground">
                                {t.about.title}
                                <br />
                                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                    {t.about.subtitle}
                                </span>
                            </h2>

                            <p className="mb-4 text-lg leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: t.about.description1 }} />

                            <p className="mb-4 text-muted-foreground">
                                {t.about.description2}
                            </p>

                            <p className="mb-8 text-muted-foreground" dangerouslySetInnerHTML={{ __html: t.about.description3 }} />

                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-xl border border-border bg-card/50 p-4">
                                    <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">4+</p>
                                    <p className="text-sm text-muted-foreground">{t.about.stats.experience}</p>
                                </div>
                                <div className="rounded-xl border border-border bg-card/50 p-4">
                                    <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">15+</p>
                                    <p className="text-sm text-muted-foreground">{t.about.stats.projects}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Scene 3: Skills */}
            <section id="skills" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-blue-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }}>
                <div className="max-w-6xl px-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 text-center text-5xl font-black text-foreground md:text-6xl"
                    >
                        {t.skills.title}{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            {t.skills.subtitle}
                        </span>
                    </motion.h2>

                    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                        {skills.map((skill, i) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="group relative"
                            >
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 opacity-0 blur-xl transition-opacity group-hover:opacity-30" />
                                <div className="relative rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-xl transition-all group-hover:border-cyan-500/50">
                                    <skill.icon className="mx-auto mb-3 h-10 w-10 text-cyan-600 dark:text-cyan-400" />
                                    <p className="mb-1 text-center text-lg font-bold text-foreground">{skill.name}</p>
                                    <p className="text-center text-xs text-muted-foreground">{skill.level}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scene 4: Experience */}
            <Experience />

            {/* Scene 5: Education */}
            <EducationSection />

            {/* Scene 6: Certifications */}
            <CertificationsSection />

            {/* Scene 7: Blog */}
            <BlogSection />

            {/* Scene 8: Projects */}
            <section id="projects" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-cyan-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }}>
                <div className="max-w-6xl px-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-5xl font-black text-foreground md:text-7xl"
                    >
                        {t.projects.title}
                        <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            {t.projects.subtitle}
                        </span>
                    </motion.h2>

                    <div className="grid gap-6 md:grid-cols-2">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.03, y: -5 }}
                                className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/50"
                            >
                                <h3 className="mb-3 text-2xl font-bold text-foreground">{project.title}</h3>
                                <p className="mb-4 text-muted-foreground">{project.desc}</p>
                                <div className="mb-4 flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <span key={tech} className="rounded-full border-0 bg-cyan-600 px-3 py-1 text-xs text-white dark:border dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <button
                                    onClick={() => handleOpenModal(project)}
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 transition-all hover:bg-cyan-500/20 dark:text-cyan-400"
                                >
                                    <Eye className="h-4 w-4" />
                                    Ver Detalhes
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Scene 9: Contact */}
            < section id="contact" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-indigo-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }
            }>
                <div className="max-w-4xl px-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <h2 className="mb-8 text-6xl font-black text-foreground md:text-8xl">
                            {t.contact.title}
                            <br />
                            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                {t.contact.subtitle}
                            </span>
                        </h2>
                        <p className="mb-12 text-xl text-muted-foreground">
                            {t.contact.description}
                        </p>
                    </motion.div>

                    <ContactFormSection />

                    <div className="mt-12 flex items-center justify-center gap-6">
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            href="https://github.com/Jhoony-Rocha"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-border bg-card/50 text-foreground backdrop-blur-xl transition-all hover:border-cyan-500"
                        >
                            <Github className="h-6 w-6" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            href="https://linkedin.com/in/jhonatas-rocha"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-border bg-card/50 text-foreground backdrop-blur-xl transition-all hover:border-cyan-500"
                        >
                            <Linkedin className="h-6 w-6" />
                        </motion.a>
                    </div>

                    <p className="mt-12 text-center text-sm text-muted-foreground">
                        {t.contact.footer}
                    </p>
                </div>
            </section >

            {/* Chatbot */}
            < Chatbot />

            {/* Project Modal */}
            {
                selectedProject && (
                    <ProjectModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        project={selectedProject}
                    />
                )
            }
        </div >
    );
}

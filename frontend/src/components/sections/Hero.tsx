"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Code2, Sparkles } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            </div>

            {/* Animated Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-500/30 blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-500/30 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-5xl text-center">
                {/* Floating Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-xl"
                >
                    <Sparkles className="h-4 w-4 text-yellow-300" />
                    <span className="text-sm font-medium text-white">
                        Desenvolvedor Fullstack
                    </span>
                </motion.div>

                {/* Main Title with Unique Typography */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-6 text-7xl font-black tracking-tighter text-white md:text-8xl lg:text-9xl"
                >
                    Jhonatas
                    <br />
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                        Rocha
                    </span>
                </motion.h1>

                {/* Subtitle with Glassmorphism */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mx-auto mb-12 max-w-2xl rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur-xl"
                >
                    <p className="text-lg leading-relaxed text-white/90 md:text-xl">
                        Transformo <span className="font-bold text-purple-300">ideias</span> em{" "}
                        <span className="font-bold text-pink-300">experiências digitais</span>{" "}
                        memoráveis. Especialista em{" "}
                        <span className="font-bold text-blue-300">Next.js</span>,{" "}
                        <span className="font-bold text-blue-300">Java</span> e{" "}
                        <span className="font-bold text-blue-300">Spring Boot</span>.
                    </p>
                </motion.div>

                {/* CTA Buttons with Glow Effect */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <a
                        href="#projetos"
                        className="group relative flex h-14 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 text-base font-bold text-white shadow-2xl shadow-purple-500/50 transition-all hover:scale-105 hover:shadow-purple-500/70"
                    >
                        <Code2 className="h-5 w-5" />
                        Ver Projetos
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 blur transition-opacity group-hover:opacity-100" />
                    </a>
                    <a
                        href="#contato"
                        className="flex h-14 items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 text-base font-medium text-white backdrop-blur-xl transition-all hover:border-white/50 hover:bg-white/20"
                    >
                        <Mail className="h-5 w-5" />
                        Contato
                    </a>
                </motion.div>

                {/* Social Links with Hover Effects */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-16 flex items-center justify-center gap-6"
                >
                    <a
                        href="https://github.com/Jhoony-Rocha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:scale-110 hover:border-white/40 hover:bg-white/20"
                    >
                        <Github className="h-5 w-5" />
                    </a>
                    <a
                        href="https://linkedin.com/in/jhonatas-rocha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:scale-110 hover:border-white/40 hover:bg-white/20"
                    >
                        <Linkedin className="h-5 w-5" />
                    </a>
                </motion.div>
            </div>

            {/* Floating Particles */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute left-1/4 top-1/3 h-2 w-2 rounded-full bg-purple-400/50"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute right-1/3 top-1/2 h-3 w-3 rounded-full bg-pink-400/50"
            />
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-1/3 right-1/4 h-2 w-2 rounded-full bg-blue-400/50"
            />
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ProjectShowcase } from "@/types/project";
import { getFeaturedProjects } from "@/lib/api";
import { ProjectCard } from "@/components/ui/project-card";

export default function Projects() {
    const [projects, setProjects] = useState<ProjectShowcase[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProjects() {
            const data = await getFeaturedProjects();
            setProjects(data);
            setLoading(false);
        }
        loadProjects();
    }, []);

    return (
        <section id="projetos" className="relative px-6 py-32">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

            <div className="relative z-10 mx-auto max-w-6xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-20 text-center"
                >
                    <h2 className="mb-6 text-5xl font-black text-white md:text-6xl">
                        Projetos em{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                            Destaque
                        </span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-xl text-white/70">
                        Seleção dos meus trabalhos mais recentes e impactantes
                    </p>
                </motion.div>

                {/* Projects Grid */}
                {loading ? (
                    <div className="flex items-center justify-center py-32">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500"></div>
                    </div>
                ) : projects.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl"
                    >
                        <p className="text-xl text-white/60">
                            Nenhum projeto cadastrado ainda. Em breve novidades! 🚀
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

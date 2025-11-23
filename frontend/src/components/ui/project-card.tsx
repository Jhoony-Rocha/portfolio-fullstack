"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { ProjectShowcase } from "@/types/project";

interface ProjectCardProps {
    project: ProjectShowcase;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/10"
        >
            {/* Image */}
            {project.heroImageUrl && (
                <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-purple-900/50 to-blue-900/50">
                    <img
                        src={project.heroImageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                    />
                </div>
            )}

            {/* Content */}
            <div className="p-6">
                <h3 className="mb-3 text-2xl font-bold text-white">
                    {project.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-white/70">{project.description}</p>

                {/* Tech Stack */}
                <div className="mb-6 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                    {project.liveDemoUrl && (
                        <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                        >
                            <ExternalLink className="h-4 w-4" />
                            Ver Projeto
                        </a>
                    )}
                    {project.sourceCodeUrl && (
                        <a
                            href={project.sourceCodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                        >
                            <Github className="h-4 w-4" />
                            Código
                        </a>
                    )}
                </div>
            </div>

            {/* Featured Badge */}
            {project.isFeatured && (
                <div className="absolute right-4 top-4 rounded-full border border-yellow-400/30 bg-yellow-500/20 px-4 py-1.5 text-xs font-bold text-yellow-300 backdrop-blur-xl">
                    ⭐ Destaque
                </div>
            )}
        </motion.div>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import TechStack from "./TechStack";

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: {
        title: string;
        fullDescription: string;
        features: string[];
        challenges?: string;
        solutions?: string;
        screenshots: string[];
        liveUrl?: string;
        githubUrl?: string;
        technologies: {
            frontend?: string[];
            backend?: string[];
            devops?: string[];
        };
    };
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Handle ESC key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            window.addEventListener("keydown", handleEsc);
            document.body.style.overflow = "hidden";
        }
        return () => {
            window.removeEventListener("keydown", handleEsc);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % project.screenshots.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-2xl md:p-8"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                aria-label="Close modal"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            {/* Title */}
                            <h2 className="mb-6 pr-12 text-3xl font-black text-foreground md:text-4xl">
                                {project.title}
                            </h2>

                            {/* Screenshots Carousel */}
                            {project.screenshots.length > 0 && (
                                <div className="relative mb-8 overflow-hidden rounded-xl bg-muted">
                                    <div className="aspect-video">
                                        <img
                                            src={project.screenshots[currentImageIndex]}
                                            alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    {/* Navigation Arrows */}
                                    {project.screenshots.length > 1 && (
                                        <>
                                            <button
                                                onClick={prevImage}
                                                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
                                                aria-label="Previous image"
                                            >
                                                <ChevronLeft className="h-6 w-6" />
                                            </button>
                                            <button
                                                onClick={nextImage}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
                                                aria-label="Next image"
                                            >
                                                <ChevronRight className="h-6 w-6" />
                                            </button>

                                            {/* Dots Indicator */}
                                            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                                                {project.screenshots.map((_, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => setCurrentImageIndex(index)}
                                                        className={`h-2 w-2 rounded-full transition-all ${index === currentImageIndex
                                                                ? "w-8 bg-white"
                                                                : "bg-white/50 hover:bg-white/75"
                                                            }`}
                                                        aria-label={`Go to image ${index + 1}`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {/* Description */}
                            <div className="mb-6">
                                <h3 className="mb-3 text-xl font-bold text-foreground">Sobre o Projeto</h3>
                                <p className="leading-relaxed text-muted-foreground">{project.fullDescription}</p>
                            </div>

                            {/* Features */}
                            {project.features.length > 0 && (
                                <div className="mb-6">
                                    <h3 className="mb-3 text-xl font-bold text-foreground">Principais Funcionalidades</h3>
                                    <ul className="space-y-2">
                                        {project.features.map((feature, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-500" />
                                                <span className="text-muted-foreground">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Technologies */}
                            <div className="mb-6">
                                <h3 className="mb-4 text-xl font-bold text-foreground">Tecnologias Utilizadas</h3>
                                <div className="space-y-4">
                                    {project.technologies.frontend && project.technologies.frontend.length > 0 && (
                                        <div>
                                            <p className="mb-2 text-sm font-medium text-muted-foreground">Frontend</p>
                                            <TechStack technologies={project.technologies.frontend} />
                                        </div>
                                    )}
                                    {project.technologies.backend && project.technologies.backend.length > 0 && (
                                        <div>
                                            <p className="mb-2 text-sm font-medium text-muted-foreground">Backend</p>
                                            <TechStack technologies={project.technologies.backend} />
                                        </div>
                                    )}
                                    {project.technologies.devops && project.technologies.devops.length > 0 && (
                                        <div>
                                            <p className="mb-2 text-sm font-medium text-muted-foreground">DevOps</p>
                                            <TechStack technologies={project.technologies.devops} />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Challenges & Solutions */}
                            {(project.challenges || project.solutions) && (
                                <div className="mb-6">
                                    {project.challenges && (
                                        <div className="mb-4">
                                            <h3 className="mb-2 text-xl font-bold text-foreground">Desafios</h3>
                                            <p className="leading-relaxed text-muted-foreground">{project.challenges}</p>
                                        </div>
                                    )}
                                    {project.solutions && (
                                        <div>
                                            <h3 className="mb-2 text-xl font-bold text-foreground">Soluções</h3>
                                            <p className="leading-relaxed text-muted-foreground">{project.solutions}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Links */}
                            <div className="flex flex-wrap gap-4">
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-6 py-3 font-medium text-white transition-all hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-600"
                                    >
                                        <ExternalLink className="h-5 w-5" />
                                        Ver Projeto Online
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-6 py-3 font-medium text-foreground transition-all hover:border-cyan-500"
                                    >
                                        <Github className="h-5 w-5" />
                                        Ver no GitHub
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}

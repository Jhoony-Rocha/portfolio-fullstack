"use client";

import { motion } from "framer-motion";

interface TechStackProps {
    technologies: string[];
    size?: "sm" | "md" | "lg";
}

export default function TechStack({ technologies, size = "md" }: TechStackProps) {
    const sizeClasses = {
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-2 text-base"
    };

    return (
        <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
                <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`rounded-full border-0 bg-cyan-600 font-medium text-white dark:border dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300 ${sizeClasses[size]}`}
                >
                    {tech}
                </motion.span>
            ))}
        </div>
    );
}

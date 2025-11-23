"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [activeSection, setActiveSection] = useState("");
    const { scrollY } = useScroll();
    const { t } = useI18n();

    // Hide/show navbar on scroll
    useEffect(() => {
        let lastScrollY = 0;

        const updateNavbar = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 50) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY) {
                setIsVisible(false); // Scrolling down
            } else {
                setIsVisible(true); // Scrolling up
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", updateNavbar);
        return () => window.removeEventListener("scroll", updateNavbar);
    }, []);

    // Track active section
    useEffect(() => {
        const sections = ["hero", "about", "skills", "experience", "education", "projects", "blog", "contact"];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 }
        );

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const navItems = [
        { id: "hero", label: t.nav?.home || "Home" },
        { id: "about", label: t.nav?.about || "About" },
        { id: "skills", label: t.nav?.skills || "Skills" },
        { id: "experience", label: t.nav?.experience || "Experience" },
        { id: "education", label: t.nav?.education || "Education" },
        { id: "projects", label: t.nav?.projects || "Projects" },
        { id: "blog", label: t.nav?.blog || "Blog" },
        { id: "contact", label: t.nav?.contact || "Contact" },
    ];

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Desktop Navbar */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: isVisible ? 0 : -100 }}
                transition={{ duration: 0.3 }}
                className="fixed top-0 left-0 right-0 z-40 hidden md:block"
            >
                <div className="mx-auto max-w-7xl px-6 py-4">
                    <div className="flex items-center justify-center">
                        <div className="flex items-center gap-1 rounded-full border border-border bg-background/80 px-6 py-3 backdrop-blur-xl">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`relative px-4 py-2 text-sm font-medium transition-colors ${activeSection === item.id
                                        ? "text-cyan-600 dark:text-cyan-400"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    {item.label}
                                    {activeSection === item.id && (
                                        <motion.div
                                            layoutId="activeSection"
                                            className="absolute inset-0 rounded-full bg-cyan-500/10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed right-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-200 bg-white/80 text-slate-900 backdrop-blur-xl transition-all hover:border-cyan-500 dark:border-slate-700 dark:bg-black/80 dark:text-white md:hidden"
                aria-label="Toggle menu"
            >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, x: "100%" }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden"
                >
                    <div className="flex h-full flex-col items-center justify-center gap-6">
                        {navItems.map((item, index) => (
                            <motion.button
                                key={item.id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => scrollToSection(item.id)}
                                className={`text-3xl font-bold transition-colors ${activeSection === item.id
                                    ? "text-cyan-600 dark:text-cyan-400"
                                    : "text-foreground hover:text-cyan-600 dark:hover:text-cyan-400"
                                    }`}
                            >
                                {item.label}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            )}
        </>
    );
}

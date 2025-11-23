"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/contexts/I18nContext";

export default function BlogPage() {
    const { t } = useI18n();

    const articles = [
        {
            id: "1",
            title: t.blog.articles.api.title,
            excerpt: t.blog.articles.api.summary,
            date: "Nov 15, 2024",
            readTime: `8 ${t.blog.readTime}`,
            category: t.blog.articles.api.category,
            slug: "api-optimization-dgmax"
        },
        {
            id: "2",
            title: t.blog.articles.microservices.title,
            excerpt: t.blog.articles.microservices.summary,
            date: "Nov 10, 2024",
            readTime: `12 ${t.blog.readTime}`,
            category: t.blog.articles.microservices.category,
            slug: "microservices-spring-boot"
        },
        {
            id: "3",
            title: t.blog.articles.journey.title,
            excerpt: t.blog.articles.journey.summary,
            date: "Nov 5, 2024",
            readTime: `10 ${t.blog.readTime}`,
            category: t.blog.articles.journey.category,
            slug: "support-to-developer"
        },
    ];

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-cyan-500/30">
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background" />

            <div className="container mx-auto px-4 py-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-cyan-400"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Portfolio
                    </Link>

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 backdrop-blur-xl">
                        <BookOpen className="h-4 w-4 text-cyan-400" />
                        <span className="text-sm font-medium text-cyan-400">Blog & Articles</span>
                    </div>

                    <h1 className="text-5xl font-black md:text-7xl">
                        {t.blog.title} <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">{t.blog.subtitle}</span>
                    </h1>
                </motion.div>

                {/* Articles Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article, i) => (
                        <motion.article
                            key={article.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative"
                        >
                            <Link href={`/blog/${article.slug}`}>
                                <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20">
                                    {/* Category Badge */}
                                    <div className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1">
                                        <span className="text-xs font-medium text-cyan-300">{article.category}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-cyan-400">
                                        {article.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                        {article.excerpt}
                                    </p>

                                    {/* Meta Info */}
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            <span>{article.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>

                                    {/* Hover Glow Effect */}
                                    <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 opacity-0 blur-xl transition-opacity group-hover:opacity-20" />
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </div>
        </main>
    );
}

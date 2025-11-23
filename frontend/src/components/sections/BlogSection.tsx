"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/contexts/I18nContext";

export default function BlogSection() {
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
        <section id="blog" className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-indigo-950/10 to-background py-32" style={{ scrollSnapAlign: "start" }}>
            <div className="max-w-6xl px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border-0 bg-cyan-600 px-4 py-2 backdrop-blur-xl dark:border dark:border-cyan-500/30 dark:bg-cyan-500/10">
                        <BookOpen className="h-4 w-4 text-white dark:text-cyan-400" />
                        <span className="text-sm font-medium text-white dark:text-cyan-400">{t.blog.title} {t.blog.subtitle}</span>
                    </div>

                    <h2 className="mb-6 text-5xl font-black text-foreground md:text-7xl">
                        {t.blog.title}
                        <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            {t.blog.subtitle}
                        </span>
                    </h2>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article, i) => (
                        <motion.article
                            key={article.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative"
                        >
                            <Link href={`/blog/${article.slug}`}>
                                <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20">
                                    {/* Category Badge */}
                                    <div className="mb-4 inline-block rounded-full border-0 bg-cyan-600 px-3 py-1 dark:border dark:border-cyan-400/30 dark:bg-cyan-500/10">
                                        <p className="text-xs text-white dark:text-muted-foreground">{article.category}</p>
                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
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

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card/50 px-8 py-4 font-bold text-foreground backdrop-blur-xl transition-all hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/50"
                    >
                        {t.blog.cta}
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

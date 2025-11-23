"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, CheckCircle } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

export default function CertificationsSection() {
    const { t } = useI18n();

    // Check if certifications exist in translations
    if (!t.certifications) {
        return null;
    }

    const certifications = [
        {
            id: "aws-cloud-practitioner",
            name: t.certifications.items.awsCloudPractitioner?.name || "AWS Certified Cloud Practitioner",
            issuer: t.certifications.items.awsCloudPractitioner?.issuer || "Amazon Web Services",
            date: t.certifications.items.awsCloudPractitioner?.date || "2024",
            credentialId: t.certifications.items.awsCloudPractitioner?.credentialId,
            verificationUrl: t.certifications.items.awsCloudPractitioner?.verificationUrl,
            logo: "☁️",
            color: "from-orange-500 to-yellow-500"
        },
        {
            id: "google-analytics",
            name: t.certifications.items.googleAnalytics?.name || "Google Analytics Certification",
            issuer: t.certifications.items.googleAnalytics?.issuer || "Google",
            date: t.certifications.items.googleAnalytics?.date || "2024",
            credentialId: t.certifications.items.googleAnalytics?.credentialId,
            verificationUrl: t.certifications.items.googleAnalytics?.verificationUrl,
            logo: "📊",
            color: "from-blue-500 to-cyan-500"
        },
        {
            id: "docker",
            name: t.certifications.items.docker?.name || "Docker Essentials",
            issuer: t.certifications.items.docker?.issuer || "Docker",
            date: t.certifications.items.docker?.date || "2023",
            credentialId: t.certifications.items.docker?.credentialId,
            verificationUrl: t.certifications.items.docker?.verificationUrl,
            logo: "🐳",
            color: "from-blue-600 to-blue-400"
        }
    ];

    return (
        <section id="certifications" className="relative min-h-screen snap-start bg-background py-20">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border-0 bg-cyan-600 px-4 py-2 backdrop-blur-xl dark:border dark:border-cyan-500/30 dark:bg-cyan-500/10">
                        <Award className="h-4 w-4 text-white dark:text-cyan-400" />
                        <span className="text-sm font-medium text-white dark:text-cyan-400">
                            {t.certifications.badge || "Certifications"}
                        </span>
                    </div>
                    <h2 className="text-5xl font-black md:text-7xl">
                        {t.certifications.title || "Certifications"}{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            {t.certifications.subtitle || "& Achievements"}
                        </span>
                    </h2>
                </motion.div>

                {/* Certifications Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/50 to-muted/50 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20">
                                {/* Logo */}
                                <div className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${cert.color} text-4xl`}>
                                    {cert.logo}
                                </div>

                                {/* Certification Name */}
                                <h3 className="mb-2 text-xl font-bold text-foreground">
                                    {cert.name}
                                </h3>

                                {/* Issuer */}
                                <p className="mb-1 text-sm text-muted-foreground">
                                    {cert.issuer}
                                </p>

                                {/* Date */}
                                <p className="mb-4 text-xs text-muted-foreground">
                                    {cert.date}
                                </p>

                                {/* Credential ID */}
                                {cert.credentialId && (
                                    <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                                        <CheckCircle className="h-3 w-3 text-green-500" />
                                        <span>ID: {cert.credentialId}</span>
                                    </div>
                                )}

                                {/* Verification Link */}
                                {cert.verificationUrl && (
                                    <a
                                        href={cert.verificationUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
                                    >
                                        {t.certifications.verify || "Verify Credential"}
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                )}

                                {/* Hover Glow Effect */}
                                <div className={`absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br ${cert.color} opacity-0 blur-xl transition-opacity group-hover:opacity-20`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

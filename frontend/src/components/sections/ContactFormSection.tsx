"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

interface FormData {
    name: string;
    email: string;
    message: string;
}

export default function ContactFormSection() {
    const { t } = useI18n();
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
            const response = await fetch(`${apiUrl}/api/v1/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error(t.contact.form.error);
            }

            setStatus("success");
            setFormData({ name: "", email: "", message: "" });

            setTimeout(() => {
                setStatus("idle");
            }, 5000);
        } catch (error) {
            setStatus("error");
            setErrorMessage(t.contact.form.error);
            setTimeout(() => {
                setStatus("idle");
            }, 5000);
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl space-y-6"
        >
            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-muted-foreground">
                        {t.contact.form.nameLabel}
                    </label>
                    <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg border border-border bg-card/50 px-4 py-3 text-foreground placeholder-muted-foreground/50 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                        placeholder={t.contact.form.namePlaceholder}
                    />
                </div>

                <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-muted-foreground">
                        {t.contact.form.emailLabel}
                    </label>
                    <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg border border-border bg-card/50 px-4 py-3 text-foreground placeholder-muted-foreground/50 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                        placeholder={t.contact.form.emailPlaceholder}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-muted-foreground">
                    {t.contact.form.messageLabel}
                </label>
                <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-lg border border-border bg-card/50 px-4 py-3 text-foreground placeholder-muted-foreground/50 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    placeholder={t.contact.form.messagePlaceholder}
                />
            </div>

            <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-bold text-white shadow-2xl shadow-cyan-500/50 transition-all hover:shadow-cyan-500/70 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === "loading" ? (
                    <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        {t.contact.form.sending}
                    </>
                ) : (
                    <>
                        <Send className="h-5 w-5" />
                        {t.contact.form.submit}
                    </>
                )}
            </button>

            {status === "success" && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-lg border border-green-500/50 bg-green-500/10 px-4 py-3 text-green-400"
                >
                    <CheckCircle className="h-5 w-5" />
                    <p>{t.contact.form.success}</p>
                </motion.div>
            )}

            {status === "error" && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-3 text-red-400"
                >
                    <AlertCircle className="h-5 w-5" />
                    <p>{errorMessage}</p>
                </motion.div>
            )}
        </motion.form>
    );
}

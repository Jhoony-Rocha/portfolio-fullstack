"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle } from "lucide-react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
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
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Erro ao enviar mensagem");
            }

            setStatus("success");
            setFormData({ name: "", email: "", message: "" });

            setTimeout(() => setStatus("idle"), 5000);
        } catch (error) {
            setStatus("error");
            setErrorMessage("Erro ao enviar mensagem. Tente novamente.");
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl space-y-6"
        >
            <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                    Nome
                </label>
                <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    placeholder="Seu nome"
                />
            </div>

            <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    placeholder="seu@email.com"
                />
            </div>

            <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                    Mensagem
                </label>
                <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-xl transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    placeholder="Sua mensagem..."
                />
            </div>

            <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: status === "idle" || status === "error" ? 1.02 : 1 }}
                whileTap={{ scale: status === "idle" || status === "error" ? 0.98 : 1 }}
                className={`flex w-full items-center justify-center gap-2 rounded-lg px-8 py-4 font-bold text-white transition-all ${status === "success"
                        ? "bg-green-600"
                        : status === "error"
                            ? "bg-red-600"
                            : "bg-gradient-to-r from-cyan-600 to-blue-600 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70"
                    }`}
            >
                {status === "loading" && (
                    <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Enviando...
                    </>
                )}
                {status === "success" && (
                    <>
                        <CheckCircle className="h-5 w-5" />
                        Mensagem Enviada!
                    </>
                )}
                {(status === "idle" || status === "error") && (
                    <>
                        <Send className="h-5 w-5" />
                        {status === "error" ? "Tentar Novamente" : "Enviar Mensagem"}
                    </>
                )}
            </motion.button>

            {status === "error" && (
                <p className="text-center text-sm text-red-400">{errorMessage}</p>
            )}
        </motion.form>
    );
}

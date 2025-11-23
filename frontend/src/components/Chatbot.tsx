"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { useI18n } from "@/contexts/I18nContext";

interface Message {
    id: string;
    text: string;
    isBot: boolean;
    timestamp: Date;
}

const normalizeText = (text: string): string => {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s]/g, "")
        .trim();
};

const similarity = (s1: string, s2: string): number => {
    const longer = s1.length > s2.length ? s1 : s2;
    const shorter = s1.length > s2.length ? s2 : s1;
    if (longer.length === 0) return 1.0;

    const editDistance = (s1: string, s2: string): number => {
        const costs: number[] = [];
        for (let i = 0; i <= s1.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= s2.length; j++) {
                if (i === 0) costs[j] = j;
                else if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) !== s2.charAt(j - 1))
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
            if (i > 0) costs[s2.length] = lastValue;
        }
        return costs[s2.length];
    };

    return (longer.length - editDistance(longer, shorter)) / longer.length;
};

export default function Chatbot() {
    const { t } = useI18n();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize greeting message when component mounts or language changes
    useEffect(() => {
        setMessages([
            {
                id: "1",
                text: t.chatbot.greeting,
                isBot: true,
                timestamp: new Date(),
            },
        ]);
    }, [t.chatbot.greeting]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const findBestMatch = (userInput: string): { answer: string; suggestion?: string } => {
        const normalized = normalizeText(userInput);

        // Map intent IDs to their translations
        const intentMap: Record<string, { answer: string; suggestion: string }> = {
            who: t.chatbot.intents.who,
            experience: t.chatbot.intents.experience,
            personality: t.chatbot.intents.personality,
            goals: t.chatbot.intents.goals,
            projects: t.chatbot.intents.projects,
            star4: t.chatbot.intents.star4,
            portfolio: t.chatbot.intents.portfolio,
            technologies: t.chatbot.intents.technologies,
            adops: t.chatbot.intents.adops,
            automations: t.chatbot.intents.automations,
            angular: t.chatbot.intents.angular,
            backend: t.chatbot.intents.backend,
            career: t.chatbot.intents.career,
            portfolioGeneral: t.chatbot.intents.portfolioGeneral,
            routine: t.chatbot.intents.routine,
            bots: t.chatbot.intents.bots,
            contact: t.chatbot.intents.contact,
            dgmax: t.chatbot.intents.dgmax,
        };

        // Keywords for each intent (language-agnostic)
        const keywords: Record<string, string[]> = {
            who: ["quem", "who", "jhonatas", "rocha"],
            experience: ["experiencia", "experience", "tempo", "time", "anos", "years"],
            personality: ["personalidade", "personality", "como", "how", "pessoa", "person"],
            goals: ["objetivos", "goals", "metas", "busca", "seeks", "carreira", "career"],
            projects: ["projetos", "projects", "desenvolveu", "developed", "criou", "created"],
            star4: ["star", "engenharia", "engineering", "site"],
            portfolio: ["portfolio", "portfollio", "site", "feito", "made"],
            technologies: ["tecnologias", "technologies", "tech", "stack", "usadas", "used"],
            adops: ["adops", "adopz"],
            automations: ["automacoes", "automations", "automatiza", "automates"],
            angular: ["angular", "rxjs", "ngrx", "habilidades", "skills"],
            backend: ["backend", "back", "node", "nest", "spring"],
            career: ["carreira", "career", "trajetoria", "trajectory"],
            portfolioGeneral: ["portfolio", "trabalhos", "works", "trab"],
            routine: ["rotina", "routine", "dia", "day"],
            bots: ["bots", "discord", "bot"],
            contact: ["contato", "contact", "falar", "talk", "email"],
            dgmax: ["dgmax", "trabalho", "work", "interactive"],
        };

        let bestMatch: string | null = null;
        let bestScore = 0;

        // Check keywords for each intent
        for (const [intentId, intentKeywords] of Object.entries(keywords)) {
            const matchingKeywords = intentKeywords.filter(keyword =>
                normalized.includes(normalizeText(keyword))
            );

            if (matchingKeywords.length > 0) {
                const score = 0.8 * (matchingKeywords.length / intentKeywords.length);
                if (score > bestScore) {
                    bestScore = score;
                    bestMatch = intentId;
                }
            }

            // Also check similarity with keywords
            for (const keyword of intentKeywords) {
                const score = similarity(normalized, normalizeText(keyword));
                if (score > 0.7 && score > bestScore) {
                    bestScore = score * 0.9;
                    bestMatch = intentId;
                }
            }
        }

        if (bestMatch && bestScore > 0.5) {
            const intent = intentMap[bestMatch];
            if (bestScore < 0.8) {
                return { answer: intent.answer, suggestion: intent.suggestion };
            }
            return { answer: intent.answer };
        }

        return {
            answer: t.chatbot.fallback
        };
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            isBot: false,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputValue("");

        setTimeout(() => {
            const { answer, suggestion } = findBestMatch(inputValue);
            const botMessages: Message[] = [];

            if (suggestion) {
                botMessages.push({
                    id: (Date.now() + 1).toString(),
                    text: suggestion,
                    isBot: true,
                    timestamp: new Date(),
                });
            }

            botMessages.push({
                id: (Date.now() + 2).toString(),
                text: answer,
                isBot: true,
                timestamp: new Date(),
            });

            setMessages((prev) => [...prev, ...botMessages]);
        }, 500);
    };

    return (
        <>
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-2xl shadow-cyan-500/50"
            >
                {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-card/95 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="flex items-center gap-3 border-b border-border bg-gradient-to-r from-cyan-600 to-blue-600 p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                                <MessageCircle className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{t.chatbot.title}</h3>
                                <p className="text-xs text-cyan-100">{t.chatbot.status}</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                                >
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.isBot ? "bg-muted text-foreground" : "bg-gradient-to-r from-cyan-600 to-blue-600 text-white"}`}>
                                        <p className="text-sm leading-relaxed">{message.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="border-t border-border p-4">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
                                    placeholder={t.chatbot.placeholder}
                                    className="flex-1 rounded-full border border-border bg-muted px-4 py-2 text-sm text-foreground placeholder-muted-foreground outline-none focus:border-cyan-500"
                                />
                                <button
                                    onClick={handleSend}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white transition-all hover:shadow-lg hover:shadow-cyan-500/50"
                                >
                                    <Send className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

"use client";

import { useI18n } from "@/contexts/I18nContext";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function TestimonialsSection() {
    const { t } = useI18n();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(1);

    console.log("🔥 TestimonialsSection RENDERIZANDO", {
        hasTestimonials: !!t.testimonials,
        hasItems: !!t.testimonials?.items,
        itemsLength: t.testimonials?.items?.length,
        currentIndex,
        itemsPerPage
    });

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setItemsPerPage(3);
            } else if (window.innerWidth >= 768) {
                setItemsPerPage(2);
            } else {
                setItemsPerPage(1);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const next = () => {
        if (!t.testimonials?.items) return;
        setCurrentIndex((prev) =>
            (prev + 1) % (t.testimonials.items.length - itemsPerPage + 1)
        );
    };

    const prev = () => {
        if (!t.testimonials?.items) return;
        setCurrentIndex((prev) =>
            prev === 0 ? t.testimonials.items.length - itemsPerPage : prev - 1
        );
    };

    // Auto-play
    useEffect(() => {
        if (!t.testimonials?.items || t.testimonials.items.length <= itemsPerPage) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) =>
                (prev + 1) % (t.testimonials.items.length - itemsPerPage + 1)
            );
        }, 5000);
        return () => clearInterval(timer);
    }, [itemsPerPage, t.testimonials?.items]);

    console.log("🔥 TestimonialsSection ANTES DO RETURN");

    // Versão simplificada SEM Framer Motion para debug
    return (
        <section
            id="testimonials"
            className="relative flex min-h-[80vh] items-center justify-center bg-gradient-to-b from-background via-purple-950/10 to-background py-32"
            style={{ scrollSnapAlign: "start" }}
        >
            {console.log("🔥 TestimonialsSection DENTRO DO JSX")}
            <div className="max-w-7xl px-8 w-full">
                <div className="text-center mb-16">
                    <h2 className="mb-4 text-5xl font-black text-foreground md:text-7xl">
                        {t.testimonials?.title || "Testimonials"}
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            {t.testimonials?.subtitle || "What People Say"}
                        </span>
                    </h2>
                </div>

                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex gap-6 transition-transform duration-500"
                            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
                        >
                            {t.testimonials?.items?.map((item, index) => (
                                <div
                                    key={index}
                                    className="min-w-[calc(100%-1.5rem)] md:min-w-[calc(50%-1.5rem)] lg:min-w-[calc(33.333%-1.5rem)] flex-shrink-0"
                                >
                                    <div className="h-full rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-xl transition-all hover:border-purple-500/50">
                                        <Quote className="mb-6 h-10 w-10 text-purple-500/50" />

                                        <p className="mb-8 text-lg italic text-muted-foreground">
                                            "{item.content}"
                                        </p>

                                        <div className="flex items-center gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-12 w-12 rounded-full object-cover ring-2 ring-purple-500/30"
                                            />
                                            <div>
                                                <p className="font-bold text-foreground">{item.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {item.role} @ {item.company}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )) || <div className="text-white">Sem depoimentos</div>}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="mt-8 flex justify-center gap-4">
                        <button
                            onClick={prev}
                            className="rounded-full border border-border bg-card/50 p-3 text-foreground backdrop-blur-xl transition-all hover:bg-purple-500/20 hover:border-purple-500"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>
                        <button
                            onClick={next}
                            className="rounded-full border border-border bg-card/50 p-3 text-foreground backdrop-blur-xl transition-all hover:bg-purple-500/20 hover:border-purple-500"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

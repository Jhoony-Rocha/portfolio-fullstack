"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useI18n } from "@/contexts/I18nContext";

export default function BlogPost() {
    const params = useParams();
    const { t, locale } = useI18n();
    const slug = params?.slug as string;

    // Mock content generator based on locale
    const getContent = (slug: string) => {
        const isPt = locale === 'pt';

        const posts = {
            "api-optimization-dgmax": {
                title: isPt ? "Otimizando APIs com Spring WebFlux" : "Optimizing APIs with Spring WebFlux",
                date: "Nov 15, 2024",
                readTime: isPt ? "8 min de leitura" : "8 min read",
                category: isPt ? "Backend" : "Backend",
                content: isPt ? `
                    <p class="mb-6">No cenário atual de fintechs, onde cada milissegundo conta, a performance das APIs é crucial. Na DGMAX Interactive, enfrentamos o desafio de modernizar nossa infraestrutura para lidar com um alto volume de transações simultâneas.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Por que Spring WebFlux?</h2>
                    <p class="mb-6">O modelo tradicional baseada em Servlets (Spring MVC) é bloqueante. Isso significa que cada requisição ocupa uma thread até ser finalizada. Com o Spring WebFlux e o Project Reactor, adotamos um modelo não-bloqueante e orientado a eventos.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Implementando R2DBC</h2>
                    <p class="mb-6">Não adianta ter uma aplicação reativa se o banco de dados é o gargalo. Substituímos o JDBC tradicional pelo R2DBC (Reactive Relational Database Connectivity), permitindo que a comunicação com o banco também seja assíncrona.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Resultados</h2>
                    <p class="mb-6">Com essas mudanças, conseguimos reduzir a latência média das requisições em 40% e aumentar a capacidade de processamento simultâneo sem a necessidade de adicionar mais hardware.</p>
                ` : `
                    <p class="mb-6">In the current fintech landscape, where every millisecond counts, API performance is crucial. At DGMAX Interactive, we faced the challenge of modernizing our infrastructure to handle a high volume of concurrent transactions.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Why Spring WebFlux?</h2>
                    <p class="mb-6">The traditional Servlet-based model (Spring MVC) is blocking. This means each request occupies a thread until it finishes. With Spring WebFlux and Project Reactor, we adopted a non-blocking, event-driven model.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Implementing R2DBC</h2>
                    <p class="mb-6">It's no use having a reactive application if the database is the bottleneck. We replaced traditional JDBC with R2DBC (Reactive Relational Database Connectivity), allowing database communication to also be asynchronous.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Results</h2>
                    <p class="mb-6">With these changes, we managed to reduce average request latency by 40% and increase concurrent processing capacity without the need to add more hardware.</p>
                `
            },
            "microservices-spring-boot": {
                title: isPt ? "Arquitetura de Microsserviços Escalável" : "Scalable Microservices Architecture",
                date: "Nov 10, 2024",
                readTime: isPt ? "12 min de leitura" : "12 min read",
                category: isPt ? "Arquitetura" : "Architecture",
                content: isPt ? `
                    <p class="mb-6">A transição de monólitos para microsserviços é uma jornada complexa, mas necessária para sistemas que precisam escalar. Neste artigo, compartilho as práticas que utilizamos.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Desacoplamento de Serviços</h2>
                    <p class="mb-6">O primeiro passo foi identificar os domínios de negócio. Utilizamos Domain-Driven Design (DDD) para delimitar as fronteiras de cada serviço, garantindo que eles fossem independentes e coesos.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Comunicação Assíncrona</h2>
                    <p class="mb-6">Para evitar acoplamento temporal, priorizamos a comunicação via mensageria (RabbitMQ/Kafka) em vez de chamadas HTTP síncronas sempre que possível.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Monitoramento e Observabilidade</h2>
                    <p class="mb-6">Em um ambiente distribuído, saber o que está acontecendo é vital. Implementamos o ELK Stack para logs centralizados e Prometheus/Grafana para métricas em tempo real.</p>
                ` : `
                    <p class="mb-6">The transition from monoliths to microservices is a complex journey, but necessary for systems that need to scale. In this article, I share the practices we used.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Service Decoupling</h2>
                    <p class="mb-6">The first step was to identify business domains. We used Domain-Driven Design (DDD) to delimit the boundaries of each service, ensuring they were independent and cohesive.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Asynchronous Communication</h2>
                    <p class="mb-6">To avoid temporal coupling, we prioritized messaging communication (RabbitMQ/Kafka) instead of synchronous HTTP calls whenever possible.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Monitoring and Observability</h2>
                    <p class="mb-6">In a distributed environment, knowing what is happening is vital. We implemented the ELK Stack for centralized logs and Prometheus/Grafana for real-time metrics.</p>
                `
            },
            "support-to-developer": {
                title: isPt ? "Minha Jornada: De Suporte para Desenvolvedor" : "My Journey: From Support to Developer",
                date: "Nov 5, 2024",
                readTime: isPt ? "10 min de leitura" : "10 min read",
                category: isPt ? "Carreira" : "Career",
                content: isPt ? `
                    <p class="mb-6">Muitos desenvolvedores começam suas carreiras em outras áreas de TI. A minha começou no suporte técnico, uma escola fundamental para entender as dores do usuário final.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">A Base no Suporte (Locaweb & Trevisan)</h2>
                    <p class="mb-6">Trabalhar com suporte me ensinou a investigar problemas (troubleshooting), ler logs e entender infraestrutura. Lidar com Linux e servidores LDAP na Locaweb me deu uma base sólida de sistemas operacionais.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">A Transição</h2>
                    <p class="mb-6">Enquanto trabalhava, comecei a estudar programação. A faculdade de Ciência da Computação na UNINOVE foi o catalisador, mas o estudo autodidata foi o que realmente acelerou meu aprendizado.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Hoje na DGMAX</h2>
                    <p class="mb-6">Hoje, como Analista de Desenvolvimento, uso todo esse background para criar sistemas não apenas funcionais, mas resilientes e fáceis de manter.</p>
                ` : `
                    <p class="mb-6">Many developers start their careers in other IT areas. Mine started in technical support, a fundamental school for understanding end-user pain points.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">The Foundation in Support (Locaweb & Trevisan)</h2>
                    <p class="mb-6">Working in support taught me to investigate problems (troubleshooting), read logs, and understand infrastructure. Dealing with Linux and LDAP servers at Locaweb gave me a solid foundation in operating systems.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">The Transition</h2>
                    <p class="mb-6">While working, I started studying programming. The Computer Science degree at UNINOVE was the catalyst, but self-taught study was what really accelerated my learning.</p>
                    
                    <h2 class="text-2xl font-bold text-foreground mb-4">Today at DGMAX</h2>
                    <p class="mb-6">Today, as a Development Analyst, I use all this background to create systems that are not only functional but resilient and easy to maintain.</p>
                `
            }
        };

        return posts[slug as keyof typeof posts];
    };

    const post = getContent(slug);

    if (!post) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
                <h1 className="mb-4 text-4xl font-bold">404 - Article Not Found</h1>
                <Link href="/blog" className="text-cyan-400 hover:underline">Back to Blog</Link>
            </div>
        );
    }

    return (
        <article className="min-h-screen bg-background text-muted-foreground selection:bg-cyan-500/30">
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background" />

            {/* Progress Bar could go here */}

            <div className="container mx-auto max-w-3xl px-4 py-20">
                <Link
                    href="/blog"
                    className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-cyan-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Articles
                </Link>

                <header className="mb-12">
                    <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
                        <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
                            <Tag className="h-3 w-3" />
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {post.date}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {post.readTime}
                        </span>
                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 text-4xl font-black text-foreground md:text-5xl leading-tight"
                    >
                        {post.title}
                    </motion.h1>

                    <div className="flex items-center gap-4 border-y border-border py-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold text-lg">
                            JR
                        </div>
                        <div>
                            <div className="font-bold text-foreground">Jhonatas Rocha</div>
                            <div className="text-sm text-muted-foreground">Full Stack Developer</div>
                        </div>
                    </div>
                </header>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="prose prose-lg mx-auto max-w-none dark:prose-invert prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-cyan-400 prose-li:text-muted-foreground prose-a:text-cyan-400 hover:prose-a:text-cyan-300"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </div>
        </article>
    );
}

/**
 * Portfolio - Jhonatas Rocha
 * @author Jhonatas Rocha
 */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Globe, Zap } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [stars, setStars] = useState<{ x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate random stars
    const newStars = Array.from({ length: 100 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
    }));
    setStars(newStars);
  }, []);

  const handleLanguageSelect = (lang: string) => {
    // Store language preference
    localStorage.setItem("portfolio-language", lang);
    // Navigate to portfolio
    router.push(`/portfolio?lang=${lang}`);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      {/* Animated Stars Background */}
      <div className="absolute inset-0">
        {stars.map((star, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="mb-8 inline-block"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Globe className="h-20 w-20 text-cyan-400" />
          </motion.div>

          <h1 className="mb-4 text-7xl font-black text-white md:text-9xl">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Jhonatas Rocha
            </span>
          </h1>

          <p className="mb-16 text-xl text-slate-400">
            Escolha seu caminho / Choose your path
          </p>
        </motion.div>

        {/* Language Selection Cards */}
        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          {/* Portuguese Option */}
          <motion.button
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLanguageSelect("pt")}
            className="group relative h-[320px] w-[280px] overflow-hidden rounded-3xl border-2 border-cyan-500/30 bg-gradient-to-br from-slate-900/80 to-slate-800/80 p-12 backdrop-blur-xl transition-all hover:border-cyan-500"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/20 opacity-0 transition-opacity group-hover:opacity-100" />

            {/* Content */}
            <div className="relative flex h-full flex-col items-center justify-center">
              <div className="mb-6 flex items-center justify-center">
                <div className="rounded-full bg-cyan-500/10 p-6">
                  <Zap className="h-12 w-12 text-cyan-400" />
                </div>
              </div>

              <h2 className="mb-3 text-4xl font-black text-white">Português</h2>
              <p className="mb-6 text-center text-slate-400">Versão em Português do Brasil</p>

              <div className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-2">
                <span className="text-sm font-medium text-cyan-300">🇧🇷 PT-BR</span>
              </div>
            </div>

            {/* Animated Border */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.3), transparent)",
              }}
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.button>

          {/* English Option */}
          <motion.button
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLanguageSelect("en")}
            className="group relative h-[320px] w-[280px] overflow-hidden rounded-3xl border-2 border-blue-500/30 bg-gradient-to-br from-slate-900/80 to-slate-800/80 p-12 backdrop-blur-xl transition-all hover:border-blue-500"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/20 opacity-0 transition-opacity group-hover:opacity-100" />

            {/* Content */}
            <div className="relative flex h-full flex-col items-center justify-center">
              <div className="mb-6 flex items-center justify-center">
                <div className="rounded-full bg-blue-500/10 p-6">
                  <Zap className="h-12 w-12 text-blue-400" />
                </div>
              </div>

              <h2 className="mb-3 text-4xl font-black text-white">English</h2>
              <p className="mb-6 text-center text-slate-400">English Version</p>

              <div className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-6 py-2">
                <span className="text-sm font-medium text-blue-300">🇺🇸 EN-US</span>
              </div>
            </div>

            {/* Animated Border */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.3), transparent)",
              }}
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.button>
        </div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-sm text-slate-600"
        >
          Full-Stack Developer • Angular • Node.js • Java Spring
        </motion.p>
      </div>
    </div>
  );
}

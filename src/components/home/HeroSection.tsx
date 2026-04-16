"use client";

import { motion } from "framer-motion";
import SearchBar from "./SearchBar";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Gradient background simulating luxury property */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(10, 10, 10, 0.95) 0%, 
                rgba(20, 20, 20, 0.85) 30%, 
                rgba(30, 25, 15, 0.9) 60%,
                rgba(10, 10, 10, 0.95) 100%
              )
            `,
          }}
        />
        {/* Subtle gold accent glow */}
        <div
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-[0.03]"
          style={{
            background:
              "radial-gradient(circle, var(--gold-500) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full opacity-[0.02]"
          style={{
            background:
              "radial-gradient(circle, var(--gold-300) 0%, transparent 70%)",
          }}
        />
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(184, 134, 11, 0.15) 35px,
              rgba(184, 134, 11, 0.15) 36px
            )`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center py-20">
        {/* Decorative line */}
        <motion.div
          className="gold-divider mb-8"
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        {/* CRECI Badge */}
        <motion.p
          className="text-xs tracking-[0.3em] text-gold-600 uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          CRECI: F-24380 · Desde 1994
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Encontre o Imóvel
          <br />
          <span className="text-gold-gradient">dos Seus Sonhos</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base md:text-lg text-dark-300 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Há mais de 30 anos proporcionando a realização de sonhos em Curitiba e
          região. Atendimento exclusivo e personalizado para cada cliente.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <SearchBar />
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <StatItem number="30+" label="Anos de Experiência" />
          <div className="w-px h-10 bg-dark-700 hidden md:block" />
          <StatItem number="500+" label="Imóveis Negociados" />
          <div className="w-px h-10 bg-dark-700 hidden md:block" />
          <StatItem number="1000+" label="Clientes Satisfeitos" />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}

function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-heading text-2xl md:text-3xl font-bold text-gold-gradient">
        {number}
      </p>
      <p className="text-xs md:text-sm text-dark-400 mt-1">{label}</p>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Users, Home, Handshake } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function AboutSection() {
  const currentYear = new Date().getFullYear();
  const yearsActive = currentYear - SITE_CONFIG.foundedYear;

  const highlights = [
    {
      icon: <Award size={24} />,
      title: `+${yearsActive} Anos`,
      description: "De experiência no mercado imobiliário de Curitiba",
    },
    {
      icon: <Users size={24} />,
      title: "Atendimento Pessoal",
      description: "Cada cliente recebe atenção exclusiva e personalizada",
    },
    {
      icon: <Home size={24} />,
      title: "Imóveis Selecionados",
      description: "Curadoria rigorosa para garantir qualidade e valor",
    },
    {
      icon: <Handshake size={24} />,
      title: "Transparência Total",
      description: "Negociações claras e documentação impecável",
    },
  ];

  return (
    <section id="about" className="section-padding bg-dark-900/50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.3em] text-gold-600 uppercase mb-4">
              Quem Somos
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Desde 1994: Proporcionando a{" "}
              <span className="text-gold-gradient">
                Concretização de Sonhos
              </span>
            </h2>
            <div className="gold-divider-left mb-8" style={{ width: 60 }} />

            <p className="text-dark-300 leading-relaxed mb-6">
              Há mais de {yearsActive} anos, atuamos de forma extremamente
              personalizada, objetivando a busca e identificação de imóveis que
              atendam de maneira plena e individualizada às necessidades e
              propósitos personalíssimos de nossos clientes.
            </p>
            <p className="text-dark-300 leading-relaxed mb-8">
              Nossa missão é transformar a busca pelo imóvel ideal em uma
              experiência prazerosa e segura. Com profundo conhecimento do
              mercado imobiliário de Curitiba e região, oferecemos assessoria
              completa desde a escolha até a escrituração.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/sobre" className="btn-gold">
                Conheça Nossa História
              </Link>
              <Link href="/contato" className="btn-outline-gold">
                Entre em Contato
              </Link>
            </div>
          </motion.div>

          {/* Right: Highlights Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="p-6 rounded-2xl bg-dark-800/40 border border-dark-700/30 hover:border-gold-800/30 transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 mb-4 group-hover:bg-gold-500/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

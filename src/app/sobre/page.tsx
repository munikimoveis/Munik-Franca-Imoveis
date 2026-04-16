"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";
import { Award, Users, ShieldCheck, Target, Heart, Sparkles } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const currentYear = new Date().getFullYear();
  const yearsActive = currentYear - SITE_CONFIG.foundedYear;

  const values = [
    { icon: <ShieldCheck />, title: "Ética e Transparência", desc: "Tratamos cada transação com o máximo rigor jurídico e clareza informativa." },
    { icon: <Target />, title: "Foco no Cliente", desc: "Não buscamos apenas vender imóveis, mas encontrar o lugar ideal para sua história." },
    { icon: <Award />, title: "Excelência", desc: "Qualidade superior no atendimento e na curadoria da nossa cartela de imóveis." },
  ];

  return (
    <div className="bg-dark-950 min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-44 pb-32 overflow-hidden border-b border-gold-800/10">
        <div className="container-custom relative z-10 text-center">
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="text-gold-500 font-bold tracking-[0.4em] uppercase text-xs mb-4"
          >
            Nossa História
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-6xl font-bold text-white mb-8"
          >
            Tradição e Modernidade no <br />
            <span className="text-gold-gradient">Mercado Imobiliário</span>
          </motion.h1>
          <div className="gold-divider mb-8" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-heading text-3xl font-bold text-white">Há {yearsActive} anos proporcionando a concretização de sonhos.</h2>
            <p className="text-dark-300 text-lg leading-relaxed">
              Atuamos de forma extremamente personalizada em Curitiba e região, objetivando a busca e identificação de imóveis que atendam de maneira plena e individualizada às necessidades e propósitos de nossos clientes.
            </p>
            <p className="text-dark-300 leading-relaxed">
              Diferenciamo-nos pelo acompanhamento em todas as etapas, desde a prospecção inicial até a entrega das chaves, garantindo que cada detalhe jurídico e burocrático seja resolvido com precisão.
            </p>
            
            <div className="flex items-center gap-6 py-8">
                <div className="text-center">
                    <p className="text-4xl font-bold text-gold-500 font-heading">+{yearsActive}</p>
                    <p className="text-xs text-dark-400 uppercase tracking-widest mt-1">Anos de Mercado</p>
                </div>
                <div className="w-px h-12 bg-dark-800" />
                <div className="text-center">
                    <p className="text-4xl font-bold text-gold-500 font-heading">100%</p>
                    <p className="text-xs text-dark-400 uppercase tracking-widest mt-1">Personalizado</p>
                </div>
            </div>
          </motion.div>

          {/* Decorative image/box */}
          <div className="relative aspect-square">
            <div className="absolute inset-0 border border-gold-800/20 rounded-3xl -rotate-3" />
            <div className="absolute inset-0 bg-dark-900 rounded-3xl flex items-center justify-center p-12 shadow-2xl overflow-hidden ring-1 ring-gold-800/30">
               <div className="text-center relative z-10">
                  <Sparkles size={48} className="text-gold-500 mx-auto mb-6" />
                  <p className="font-heading text-2xl text-white italic">"A chave para um bom negócio não é apenas o valor, mas o bem-estar de quem habita."</p>
               </div>
               {/* Decorative background light */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-3xl" />
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold-500/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-dark-900/50 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Nossos Valores</h2>
            <div className="gold-divider" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div 
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-3xl border-gold-800/5 text-center group hover:border-gold-800/20 transition-all"
              >
                <div className="w-16 h-16 bg-gold-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-gold-500 group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-4">{v.title}</h3>
                <p className="text-dark-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="section-padding container-custom text-center">
        <h2 className="font-heading text-3xl font-bold text-white mb-8">Pronto para encontrar seu próximo imóvel?</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/imoveis" className="btn-gold px-12">Ver Imóveis</Link>
            <Link href="/contato" className="btn-outline-gold px-12">Fale Conosco</Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";
import { Phone, Mail, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Obrigado pelo contato! Esta é uma demonstração, o formulário será integrado ao Supabase em breve.");
  };

  return (
    <div className="bg-dark-950 min-h-screen pt-32">
      <Navbar />
      
      <main className="container-custom pb-24">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Estamos à sua <br /> <span className="text-gold-gradient">disposição</span>
          </motion.h1>
          <p className="text-dark-400 max-w-2xl mx-auto">
            Seja para comprar, vender ou avaliar seu imóvel, nossa equipe está pronta para oferecer um atendimento de excelência.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <ContactCard 
                icon={<Phone className="text-gold-500" />} 
                title="Telefone / WhatsApp"
                value={SITE_CONFIG.phone}
                link={`https://wa.me/${SITE_CONFIG.phoneRaw}`}
            />
            <ContactCard 
                icon={<Mail className="text-gold-500" />} 
                title="E-mail"
                value={SITE_CONFIG.email}
                link={`mailto:${SITE_CONFIG.email}`}
            />
            <ContactCard 
                icon={<MapPin className="text-gold-500" />} 
                title="Localização"
                value="Atendimento em Curitiba e Região Metropolitana"
            />
            <ContactCard 
                icon={<Clock className="text-gold-500" />} 
                title="Horário de Atendimento"
                value="Segunda a Sexta: 09h às 18h"
            />
            
            <div className="p-6 bg-gold-600/5 border border-gold-800/20 rounded-2xl">
                <p className="text-[10px] text-gold-600 uppercase font-bold tracking-widest mb-2">Registro Profissional</p>
                <p className="text-sm text-dark-300">Responsável Técnica: Munik França <br /> **CRECI {SITE_CONFIG.creci}**</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.form 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleSubmit}
                className="glass p-8 md:p-12 rounded-3xl border-gold-800/10 shadow-2xl space-y-6"
            >
              <h2 className="font-heading text-2xl font-bold text-white mb-8">Envie uma mensagem</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-dark-500 font-bold ml-1">Nome Completo</label>
                  <input type="text" required placeholder="Seu nome" className="w-full bg-dark-900 border border-dark-800 rounded-xl px-5 py-3 text-white focus:border-gold-700 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-dark-500 font-bold ml-1">E-mail</label>
                  <input type="email" required placeholder="seu@email.com" className="w-full bg-dark-900 border border-dark-800 rounded-xl px-5 py-3 text-white focus:border-gold-700 outline-none transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-dark-500 font-bold ml-1">WhatsApp</label>
                  <input type="tel" required placeholder="(41) 00000-0000" className="w-full bg-dark-900 border border-dark-800 rounded-xl px-5 py-3 text-white focus:border-gold-700 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-dark-500 font-bold ml-1">Assunto</label>
                  <select className="w-full bg-dark-900 border border-dark-800 rounded-xl px-5 py-3 text-white focus:border-gold-700 outline-none transition-all">
                    <option>Interesse em Comprar</option>
                    <option>Interesse em Vender</option>
                    <option>Solicitar Avaliação</option>
                    <option>Outros Assuntos</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-dark-500 font-bold ml-1">Mensagem</label>
                <textarea rows={4} required placeholder="Como podemos te ajudar?" className="w-full bg-dark-900 border border-dark-800 rounded-xl px-5 py-3 text-white focus:border-gold-700 outline-none transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="btn-gold w-full md:w-auto px-12 py-4 flex items-center justify-center gap-2">
                Enviar Mensagem <Send size={18} />
              </button>
            </motion.form>
          </div>

        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function ContactCard({ icon, title, value, link }: any) {
  const Content = (
    <div className="p-6 bg-dark-900/50 border border-dark-800 rounded-2xl hover:border-gold-800/30 transition-all flex items-center gap-4 group">
      <div className="w-12 h-12 bg-dark-800 rounded-xl flex items-center justify-center group-hover:bg-gold-600/10 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-dark-500 uppercase font-bold tracking-widest mb-1">{title}</p>
        <p className="text-white font-medium">{value}</p>
      </div>
    </div>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block">
        {Content}
      </a>
    );
  }

  return Content;
}

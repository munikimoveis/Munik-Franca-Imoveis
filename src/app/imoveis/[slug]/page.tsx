"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { formatCurrency, getWhatsAppLink } from "@/lib/utils";
import { Bed, Bath, Car, Maximize2, MapPin, Calendar, CheckCircle2, Share2, Heart, ArrowLeft, Send } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PropertyDetailsPage() {
  const { slug } = useParams();
  const property = MOCK_PROPERTIES.find((p) => p.slug === slug) || MOCK_PROPERTIES[0];

  const whatsappUrl = getWhatsAppLink(
    "5541999317344",
    `Olá! Tenho interesse no imóvel: ${property.title} (Cod: ${property.code}). Poderia me passar mais informações?`
  );

  const amenities = property.amenities || [
    "Ar Condicionado", "Armários Embutidos", "Churrasqueira", "Piscina", 
    "Portaria 24h", "Academia", "Salão de Festas", "Varanda Gourmet"
  ];

  return (
    <div className="bg-dark-950 min-h-screen pt-20">
      <Navbar />

      {/* Hero Gallery Placeholder */}
      <section className="relative h-[60vh] min-h-[400px] w-full bg-dark-900 border-b border-gold-800/10 overflow-hidden">
        {/* Mock Gallery - Gradient background for now */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `linear-gradient(135deg, hsl(${(parseInt(property.id) * 50) % 360}, 20%, 30%), #0A0A0A)`
          }}
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
                <Maximize2 size={64} className="text-dark-700 mx-auto mb-4" />
                <p className="text-dark-500 font-heading text-xl">Galeria de Imagens do Imóvel</p>
                <p className="text-dark-600 text-sm mt-2">Clique para ampliar as fotos</p>
            </div>
        </div>

        {/* Floating Actions */}
        <div className="absolute top-8 left-8">
            <Link href="/imoveis" className="flex items-center gap-2 px-4 py-2 bg-dark-950/80 backdrop-blur-md rounded-full border border-dark-700 text-sm hover:text-gold-400 transition-all">
                <ArrowLeft size={16} /> Voltar para lista
            </Link>
        </div>

        <div className="absolute top-8 right-8 flex gap-3">
            <button className="w-10 h-10 bg-dark-950/80 backdrop-blur-md rounded-full border border-dark-700 flex items-center justify-center hover:text-red-400 transition-all">
                <Heart size={18} />
            </button>
            <button className="w-10 h-10 bg-dark-950/80 backdrop-blur-md rounded-full border border-dark-700 flex items-center justify-center hover:text-gold-400 transition-all">
                <Share2 size={18} />
            </button>
        </div>
      </section>

      <main className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-gold-600 text-white text-[10px] font-bold rounded uppercase tracking-widest">{property.transaction_type}</span>
                <span className="px-3 py-1 bg-dark-900 border border-dark-700 text-dark-400 text-[10px] font-bold rounded uppercase tracking-widest">Cod: {property.code}</span>
              </div>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">{property.title}</h1>
              <div className="flex items-center gap-2 text-gold-500">
                <MapPin size={18} />
                <address className="not-italic text-lg text-dark-300">
                  {property.neighborhood}, {property.city} - {property.state}
                </address>
              </div>
            </motion.div>

            {/* Features Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-8 border-y border-dark-900">
              <FeatureBox icon={<Maximize2 />} label="Área Total" value={`${property.area_total} m²`} />
              <FeatureBox icon={<Bed />} label="Quartos" value={property.bedrooms} />
              <FeatureBox icon={<Bath />} label="Banheiros" value={property.bathrooms} />
              <FeatureBox icon={<Car />} label="Vagas" value={property.parking_spots} />
            </div>

            {/* Description */}
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-white">Descrição</h2>
              <p className="text-dark-300 leading-relaxed whitespace-pre-line text-lg">
                {property.description}
              </p>
            </section>

            {/* Amenities */}
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-white">Características do Imóvel</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map(item => (
                  <div key={item} className="flex items-center gap-2 text-dark-400">
                    <CheckCircle2 size={16} className="text-gold-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Price Card */}
              <div className="glass p-8 rounded-3xl border-gold-800/10 shadow-2xl">
                <p className="text-dark-400 text-sm mb-1 uppercase tracking-widest font-semibold">Preço de Venda</p>
                <p className="text-4xl font-bold text-white mb-6 font-heading">
                  {formatCurrency(property.price)}
                </p>
                
                {property.condo_fee && (
                   <div className="flex justify-between text-sm text-dark-400 mb-6 pb-6 border-b border-dark-800">
                     <span>Condomínio</span>
                     <span>{formatCurrency(property.condo_fee)}</span>
                   </div>
                )}

                <div className="space-y-4">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold w-full text-center py-4 flex items-center justify-center gap-2 text-base">
                    Falar com Corretor <Send size={18} />
                  </a>
                  <button className="btn-outline-gold w-full py-4 text-base">
                    Agendar Visita
                  </button>
                </div>
              </div>

              {/* Safety Badge */}
              <div className="bg-dark-900 border border-dark-800 p-6 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-600/10 rounded-full flex items-center justify-center text-gold-500">
                  <Calendar size={24} />
                </div>
                <div>
                    <p className="text-sm font-bold text-white">Transação Segura</p>
                    <p className="text-xs text-dark-400">Documentação 100% verificada pela nossa equipe.</p>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function FeatureBox({ icon, label, value }: any) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-dark-900/50 rounded-2xl border border-dark-800/20">
      <span className="text-gold-600">{icon}</span>
      <div>
        <p className="text-[10px] text-dark-500 uppercase font-bold tracking-widest">{label}</p>
        <p className="text-lg font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

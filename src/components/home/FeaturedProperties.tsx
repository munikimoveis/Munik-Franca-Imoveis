"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PropertyCard from "@/components/properties/PropertyCard";
import { MOCK_PROPERTIES } from "@/lib/mock-data";

export default function FeaturedProperties() {
  const featuredProperties = MOCK_PROPERTIES.filter((p) => p.is_featured).slice(
    0,
    6
  );

  return (
    <section id="featured-properties" className="section-padding bg-dark-950">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.3em] text-gold-600 uppercase mb-4">
            Seleção Premium
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Imóveis em{" "}
            <span className="text-gold-gradient">Destaque</span>
          </h2>
          <div className="gold-divider mt-6 mb-6" />
          <p className="text-dark-300 max-w-xl mx-auto text-sm md:text-base">
            Confira nossa seleção exclusiva de imóveis em Curitiba e região,
            escolhidos especialmente para você.
          </p>
        </motion.div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProperties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/imoveis"
            className="btn-outline-gold inline-flex items-center gap-2 group"
          >
            Ver Todos os Imóveis
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

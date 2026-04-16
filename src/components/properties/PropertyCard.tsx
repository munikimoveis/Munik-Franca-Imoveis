"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bed, Bath, Car, Maximize, MapPin, Heart } from "lucide-react";
import { Property } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
    // TODO: Save to localStorage
  };

  const transactionLabel =
    property.transaction_type === "venda" ? "VENDA" : "LOCAÇÃO";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/imoveis/${property.slug}`}
        className="group block rounded-2xl overflow-hidden bg-dark-900 border border-dark-800/50 card-hover"
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* Placeholder image with gradient */}
          <div className="absolute inset-0 img-placeholder">
            <div
              className="w-full h-full img-zoom"
              style={{
                background: `linear-gradient(135deg, 
                  hsl(${(parseInt(property.id) * 40) % 360}, 15%, 20%), 
                  hsl(${(parseInt(property.id) * 40 + 30) % 360}, 10%, 15%))`,
              }}
            >
              {/* Property type icon as placeholder */}
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Maximize size={40} className="text-dark-500 mx-auto mb-2" />
                  <span className="text-dark-500 text-xs">{property.property_type}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase rounded-lg bg-gold-500/90 text-white backdrop-blur-sm">
              {transactionLabel}
            </span>
            {property.is_featured && (
              <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase rounded-lg bg-dark-900/80 text-gold-400 border border-gold-700/50 backdrop-blur-sm">
                Destaque
              </span>
            )}
            {property.is_luxury && (
              <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase rounded-lg bg-dark-900/80 text-gold-300 border border-gold-600/50 backdrop-blur-sm">
                Luxo
              </span>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-dark-900/60 backdrop-blur-sm flex items-center justify-center text-dark-300 hover:text-red-400 transition-all hover:scale-110"
            aria-label={isFavorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          >
            <Heart
              size={16}
              className={isFavorited ? "fill-red-500 text-red-500" : ""}
            />
          </button>

          {/* Price overlay */}
          <div className="absolute bottom-3 left-3">
            <p className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
              {formatCurrency(property.price)}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Location */}
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin size={13} className="text-gold-500 flex-shrink-0" />
            <p className="text-xs text-gold-400 tracking-wide uppercase">
              {property.city} — {property.neighborhood}
            </p>
          </div>

          {/* Title */}
          <h3 className="text-base font-semibold text-dark-100 group-hover:text-gold-300 transition-colors line-clamp-2 mb-3 leading-snug">
            {property.title}
          </h3>

          {/* Description preview */}
          <p className="text-sm text-dark-400 line-clamp-2 mb-4 leading-relaxed">
            {property.description}
          </p>

          {/* Features */}
          <div className="flex items-center gap-4 pt-4 border-t border-dark-800/50">
            {property.bedrooms > 0 && (
              <FeatureItem icon={<Bed size={15} />} value={property.bedrooms} label="Quartos" />
            )}
            {property.bathrooms > 0 && (
              <FeatureItem icon={<Bath size={15} />} value={property.bathrooms} label="Banh." />
            )}
            {property.parking_spots > 0 && (
              <FeatureItem icon={<Car size={15} />} value={property.parking_spots} label="Vagas" />
            )}
            {property.area_total && (
              <FeatureItem
                icon={<Maximize size={15} />}
                value={`${property.area_total}`}
                label="m²"
              />
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function FeatureItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-dark-300">
      <span className="text-gold-600">{icon}</span>
      <span className="text-sm font-medium">{value}</span>
      <span className="text-xs text-dark-500">{label}</span>
    </div>
  );
}

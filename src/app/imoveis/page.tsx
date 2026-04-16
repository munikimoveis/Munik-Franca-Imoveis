"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/home/SearchBar";
import PropertyCard from "@/components/properties/PropertyCard";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, LayoutGrid, List as ListIcon, X } from "lucide-react";

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sorting state
  const [sortBy, setSortBy] = useState("recent");

  const sortedProperties = useMemo(() => {
    const props = [...MOCK_PROPERTIES];
    if (sortBy === "price-asc") return props.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return props.sort((a, b) => b.price - a.price);
    if (sortBy === "area-desc") return props.sort((a, b) => (b.area_total || 0) - (a.area_total || 0));
    return props; // default or recent
  }, [sortBy]);

  return (
    <div className="bg-dark-950 min-h-screen pt-24 md:pt-32">
      <Navbar />
      
      <main className="container-custom pb-20">
        {/* Header and Search */}
        <div className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-heading text-4xl font-bold text-white mb-2">Imóveis em <span className="text-gold-gradient">Curitiba</span></h1>
            <p className="text-dark-400">Encontramos {MOCK_PROPERTIES.length} imóveis exclusivos para você.</p>
          </motion.div>
          
          <div className="glass rounded-3xl p-6 md:p-8 shadow-2xl border-gold-800/10">
            <SearchBar />
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-dark-900">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-dark-900 border border-dark-800 rounded-lg text-sm"
            >
              <SlidersHorizontal size={16} /> Filtros
            </button>
            <div className="hidden lg:flex items-center gap-2 text-sm text-dark-400">
              <span>Visualização:</span>
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-gold-500/10 text-gold-500" : "text-dark-500 hover:text-dark-300"}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-gold-500/10 text-gold-500" : "text-dark-500 hover:text-dark-300"}`}
              >
                <ListIcon size={20} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <label className="text-sm text-dark-400 whitespace-nowrap hidden sm:block">Ordenar por:</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-48 bg-dark-900 border border-dark-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-gold-700 transition-colors"
            >
              <option value="recent">Mais Recentes</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
              <option value="area-desc">Maior Área</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        <div className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
          <AnimatePresence mode="popLayout">
            {sortedProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index % 6} />
            ))}
          </AnimatePresence>
        </div>

        {/* No Results Placeholder (if filtered) */}
        {sortedProperties.length === 0 && (
          <div className="py-32 text-center">
            <h3 className="text-xl text-dark-300">Nenhum imóvel encontrado com esses filtros.</h3>
            <button className="text-gold-500 underline mt-2">Limpar todos os filtros</button>
          </div>
        )}

        {/* Pagination placeholder */}
        <div className="mt-20 flex justify-center gap-2">
           <PaginationButton active>1</PaginationButton>
           <PaginationButton>2</PaginationButton>
           <PaginationButton>3</PaginationButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function PaginationButton({ children, active = false }: any) {
  return (
    <button className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
      active 
        ? "bg-gold-500 text-white font-bold" 
        : "bg-dark-900 border border-dark-800 text-dark-400 hover:border-gold-800/50 hover:text-gold-400"
    }`}>
      {children}
    </button>
  );
}

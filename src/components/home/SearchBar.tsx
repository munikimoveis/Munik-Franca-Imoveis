"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TRANSACTION_TYPES,
  PROPERTY_TYPES,
  NEIGHBORHOODS,
  PRICE_RANGES,
} from "@/lib/constants";

export default function SearchBar() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("venda");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    property_type: "",
    neighborhood: "",
    price_range: "",
    code: "",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("transaction", activeTab);
    if (filters.property_type)
      params.set("property_type", filters.property_type);
    if (filters.neighborhood) params.set("neighborhood", filters.neighborhood);
    if (filters.price_range) params.set("price_range", filters.price_range);
    if (filters.code) params.set("code", filters.code);
    router.push(`/imoveis?${params.toString()}`);
  };

  const handleCodeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (filters.code) {
      router.push(`/imoveis?code=${filters.code}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Transaction Type Tabs */}
      <div className="flex justify-center mb-4">
        <div className="glass rounded-full p-1 inline-flex">
          {TRANSACTION_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => setActiveTab(type.value)}
              className={`
                relative px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300
                ${
                  activeTab === type.value
                    ? "text-white"
                    : "text-dark-400 hover:text-dark-200"
                }
              `}
            >
              {activeTab === type.value && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-700 to-gold-500"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch}>
        <div className="glass rounded-2xl p-3 md:p-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Property Type */}
            <div className="flex-1">
              <label htmlFor="property-type-select" className="sr-only">Tipo de Imóvel</label>
              <select
                id="property-type-select"
                value={filters.property_type}
                onChange={(e) =>
                  setFilters({ ...filters, property_type: e.target.value })
                }
                className="w-full h-12 px-4 rounded-xl bg-dark-800/80 border border-dark-700/50 text-dark-200 text-sm focus:border-gold-600 focus:outline-none transition-colors appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                }}
              >
                <option value="">Tipo de Imóvel</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Neighborhood */}
            <div className="flex-1">
              <label htmlFor="neighborhood-select" className="sr-only">Bairro</label>
              <select
                id="neighborhood-select"
                value={filters.neighborhood}
                onChange={(e) =>
                  setFilters({ ...filters, neighborhood: e.target.value })
                }
                className="w-full h-12 px-4 rounded-xl bg-dark-800/80 border border-dark-700/50 text-dark-200 text-sm focus:border-gold-600 focus:outline-none transition-colors appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                }}
              >
                <option value="">Bairro</option>
                {NEIGHBORHOODS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="flex-1">
              <label htmlFor="price-range-select" className="sr-only">Faixa de Preço</label>
              <select
                id="price-range-select"
                value={filters.price_range}
                onChange={(e) =>
                  setFilters({ ...filters, price_range: e.target.value })
                }
                className="w-full h-12 px-4 rounded-xl bg-dark-800/80 border border-dark-700/50 text-dark-200 text-sm focus:border-gold-600 focus:outline-none transition-colors appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                }}
              >
                <option value="">Faixa de Preço</option>
                {PRICE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-gold-700 to-gold-500 text-white font-semibold text-sm hover:from-gold-600 hover:to-gold-400 transition-all duration-300 flex items-center gap-2 justify-center shadow-lg shadow-gold-900/20 hover:shadow-gold-800/30 hover:-translate-y-0.5"
              aria-label="Buscar imóveis"
            >
              <Search size={18} />
              <span className="hidden sm:inline">Buscar</span>
            </button>
          </div>

          {/* Code Search Toggle */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-dark-700/30">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="text-xs text-dark-400 hover:text-gold-400 transition-colors flex items-center gap-1.5"
            >
              <SlidersHorizontal size={14} />
              Busca por Código do Imóvel
            </button>

            {(filters.property_type ||
              filters.neighborhood ||
              filters.price_range) && (
              <button
                type="button"
                onClick={() =>
                  setFilters({
                    property_type: "",
                    neighborhood: "",
                    price_range: "",
                    code: "",
                  })
                }
                className="text-xs text-dark-500 hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <X size={12} />
                Limpar filtros
              </button>
            )}
          </div>

          {/* Code search field */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-3 flex gap-3">
                  <div className="flex-1">
                    <label htmlFor="property-code-input" className="sr-only">Código do Imóvel</label>
                    <input
                      id="property-code-input"
                      type="text"
                      placeholder="Digite o código do imóvel (ex: REF-001)"
                      value={filters.code}
                      onChange={(e) =>
                        setFilters({ ...filters, code: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-xl bg-dark-800/80 border border-dark-700/50 text-dark-200 text-sm placeholder:text-dark-500 focus:border-gold-600 focus:outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCodeSearch}
                    className="h-12 px-6 rounded-xl bg-dark-700 text-dark-200 font-medium text-sm hover:bg-dark-600 transition-colors flex items-center gap-2"
                  >
                    <Search size={16} />
                    Buscar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}

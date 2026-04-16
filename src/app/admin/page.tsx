"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Home, Building2, Users, PieChart, Settings, LogOut, Bell, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { label: "Total de Imóveis", value: "33", icon: <Building2 className="text-gold-500" /> },
    { label: "Novos Leads", value: "12", icon: <Users className="text-gold-500" /> },
    { label: "Visitas Agendadas", value: "8", icon: <PieChart className="text-gold-500" /> },
  ];

  return (
    <div className="min-h-screen bg-dark-950 flex text-dark-100">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-900 border-r border-dark-800 flex flex-col">
        <div className="p-6 border-b border-dark-800">
          <Link href="/" className="flex flex-col">
            <span className="font-heading text-xl font-bold text-gold-gradient tracking-wider">
              MUNIK FRANÇA
            </span>
            <span className="text-[10px] tracking-[0.3em] text-dark-400">ADMIN PANEL</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
          <SidebarItem icon={<Building2 size={20} />} label="Imóveis" active={activeTab === "properties"} onClick={() => setActiveTab("properties")} />
          <SidebarItem icon={<Users size={20} />} label="Leads / Contatos" active={activeTab === "leads"} onClick={() => setActiveTab("leads")} />
          <SidebarItem icon={<PieChart size={20} />} label="Relatórios" />
        </nav>

        <div className="p-4 border-t border-dark-800 space-y-2">
          <SidebarItem icon={<Settings size={20} />} label="Configurações" />
          <SidebarItem icon={<LogOut size={20} />} label="Sair" className="text-red-400 hover:text-red-300 hover:bg-red-400/10" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header Hero */}
        <header className="relative h-64 overflow-hidden border-b border-gold-800/20">
          <Image 
            src="/dashboard_luxury_hero.png" 
            alt="Dashboard Header" 
            fill 
            className="object-cover opacity-40 grayscale-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent" />
          
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <div className="flex justify-between items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <p className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-2">Seja bem-vinda de volta</p>
                <h1 className="font-heading text-4xl font-bold text-white">Munik França</h1>
              </motion.div>
              
              <div className="flex gap-4">
                <button className="p-2 bg-dark-800/50 rounded-full border border-dark-700 text-dark-300 hover:text-white transition-all">
                  <Bell size={20} />
                </button>
                <div className="flex items-center gap-3 bg-dark-800/80 border border-dark-700 rounded-full pl-4 pr-1 py-1">
                  <span className="text-sm font-medium">munikfrancaimoveis@gmail.com</span>
                  <div className="w-8 h-8 rounded-full bg-gold-600 flex items-center justify-center font-bold">M</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 space-y-8">
          {/* Quick Stats */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-900 border border-dark-800 p-6 rounded-2xl flex items-center gap-4 hover:border-gold-800/30 transition-all"
              >
                <div className="p-3 bg-gold-950/20 rounded-xl border border-gold-900/10">{stat.icon}</div>
                <div>
                  <p className="text-dark-400 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </section>

          {/* Table Placeholder */}
          <section className="bg-dark-900 border border-dark-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-dark-800 flex justify-between items-center">
              <h2 className="font-heading text-xl font-bold">Imóveis Recentes</h2>
              <Link href="/admin/imoveis/novo" className="btn-gold py-2 px-4 text-xs">Adicionar Novo</Link>
            </div>
            <div className="p-8 text-center text-dark-500">
              <p>Carregando dados do banco de dados...</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false, onClick, className = "" }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
          ? "bg-gold-600/10 text-gold-400 border border-gold-900/20" 
          : "text-dark-400 hover:text-dark-200 hover:bg-dark-800"
      } ${className}`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

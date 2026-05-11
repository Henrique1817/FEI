"use client";

import React, { useEffect, useRef } from "react";
import { Plus, Search, Filter, MoreHorizontal, MapPin, Clock } from "lucide-react";
import { gsap } from "gsap";

const vagas = [
  {
    id: 1,
    title: "Professor de Futebol Infantil",
    local: "Quadra Comunitária - Zona Sul",
    time: "Sábados, 09:00 - 12:00",
    status: "Ativa",
    volunteers: 4,
    maxVolunteers: 5,
    candidates: 12,
  },
  {
    id: 2,
    title: "Auxiliar de Natação",
    local: "Clube Municipal",
    time: "Terças e Quintas, 14:00 - 16:00",
    status: "Ativa",
    volunteers: 2,
    maxVolunteers: 2,
    candidates: 8,
  },
  {
    id: 3,
    title: "Recreador Esportivo",
    local: "Parque da Juventude",
    time: "Domingos, 10:00 - 15:00",
    status: "Pausada",
    volunteers: 0,
    maxVolunteers: 3,
    candidates: 5,
  },
  {
    id: 4,
    title: "Técnico de Vôlei",
    local: "Ginásio Poliesportivo",
    time: "Segundas e Quartas, 18:00 - 20:00",
    status: "Encerrada",
    volunteers: 3,
    maxVolunteers: 3,
    candidates: 20,
  },
];

export default function VagasPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Minhas Vagas</h1>
          <p className="text-slate-500 mt-1">Gerencie as oportunidades oferecidas pela sua instituição.</p>
        </div>
        
        <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-green-600/20 hover:shadow-green-600/40 hover:-translate-y-0.5 active:translate-y-0">
          <Plus className="w-5 h-5" />
          Criar Nova Vaga
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar vagas..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-medium">
          <Filter className="w-5 h-5" />
          Filtros
        </button>
      </div>

      {/* Vagas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vagas.map((vaga) => (
          <div key={vaga.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-green-100 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                vaga.status === "Ativa" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                vaga.status === "Pausada" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                "bg-slate-100 text-slate-500 border border-slate-200"
              }`}>
                {vaga.status}
              </span>
              <button className="text-slate-400 hover:text-slate-900 transition-colors p-1 rounded-lg hover:bg-slate-50">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-green-600 transition-colors">{vaga.title}</h3>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin className="w-4 h-4 text-slate-400" />
                {vaga.local}
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Clock className="w-4 h-4 text-slate-400" />
                {vaga.time}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Voluntários</p>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-bold text-slate-900">{vaga.volunteers}<span className="text-sm font-normal text-slate-400">/{vaga.maxVolunteers}</span></div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-xs font-medium text-slate-500 mb-1">Candidatos</p>
                <p className="text-lg font-bold text-blue-600">{vaga.candidates}</p>
              </div>
            </div>
            
            <div className="mt-4 pt-4">
               <button className="w-full py-2 bg-green-50 text-green-700 font-semibold rounded-lg hover:bg-green-100 transition-colors">
                 Gerenciar Vaga
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import DashboardStats from "@/components/instituicao/DashboardStats";
import VagasList from "@/components/instituicao/VagasList";
import VoluntariosList from "@/components/instituicao/VoluntariosList";
import { Plus } from "lucide-react";
import { gsap } from "gsap";

export default function InstituicaoDashboard() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div ref={headerRef} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Visão Geral</h1>
          <p className="text-slate-500 mt-1">Bem-vindo de volta! Aqui está o resumo das suas ações.</p>
        </div>
        
        <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-green-600/20 hover:shadow-green-600/40 hover:-translate-y-0.5 active:translate-y-0">
          <Plus className="w-5 h-5" />
          Nova Vaga
        </button>
      </div>

      {/* Stats Section */}
      <DashboardStats />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-auto lg:h-[500px]">
        {/* Vagas List - Takes up 2 columns on large screens */}
        <div className="lg:col-span-2 flex flex-col h-full">
          <VagasList />
        </div>
        
        {/* Voluntarios List - Takes up 1 column on large screens */}
        <div className="lg:col-span-1 flex flex-col h-full">
          <VoluntariosList />
        </div>
      </div>
    </div>
  );
}

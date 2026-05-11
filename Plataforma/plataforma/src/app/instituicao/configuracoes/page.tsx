"use client";

import React, { useEffect, useRef } from "react";
import { Save, Building2, MapPin, Globe, Camera } from "lucide-react";
import { gsap } from "gsap";

export default function ConfiguracoesPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Configurações do Perfil</h1>
          <p className="text-slate-500 mt-1">Atualize as informações públicas da sua instituição.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        
        {/* Cover & Avatar Area */}
        <div className="relative h-48 bg-gradient-to-r from-green-400 to-emerald-600">
          <button className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-lg backdrop-blur-sm transition-colors flex items-center gap-2 text-sm font-medium">
            <Camera className="w-4 h-4" />
            Alterar Capa
          </button>
        </div>
        
        <div className="px-8 pb-8 relative">
          {/* Avatar Profile */}
          <div className="relative w-32 h-32 -mt-16 mb-6 rounded-2xl border-4 border-white bg-white shadow-lg overflow-hidden group">
            <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
               <Building2 className="w-12 h-12" />
            </div>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-[2px]">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                Nome da Instituição
                <input
                  defaultValue="Projeto Asas do Bem"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                />
              </label>

              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                CNPJ
                <input
                  defaultValue="00.000.000/0001-00"
                  disabled
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-slate-500 cursor-not-allowed"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              Descrição Pública
              <textarea
                rows={4}
                defaultValue="Somos uma instituição focada em levar o esporte para comunidades carentes, transformando a vida de centenas de crianças."
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10 resize-none"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                Endereço Sede
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    defaultValue="Rua das Flores, 123 - Centro"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
              </label>

              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                Website
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    defaultValue="https://asasdobem.org"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
              </label>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button type="button" className="px-6 py-3 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors">
                Cancelar
              </button>
              <button type="button" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-all shadow-lg shadow-green-600/20 hover:shadow-green-600/40 hover:-translate-y-0.5 active:translate-y-0">
                <Save className="w-5 h-5" />
                Salvar Alterações
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { Search, Filter, Mail, Phone, ExternalLink, ShieldCheck, ShieldAlert, BadgeCheck } from "lucide-react";
import { gsap } from "gsap";
import { clsx } from "clsx";

const voluntariosList = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana.silva@email.com",
    vaga: "Professor de Futebol Infantil",
    avatar: "AS",
    color: "bg-blue-100 text-blue-700",
    status: "Aprovado",
    appliedDate: "12 Abril, 2024",
    phone: "(11) 98765-4321",
    verified: true,
  },
  {
    id: 2,
    name: "Carlos Mendes",
    email: "carlos.m@email.com",
    vaga: "Auxiliar de Natação",
    avatar: "CM",
    color: "bg-emerald-100 text-emerald-700",
    status: "Pendente",
    appliedDate: "14 Abril, 2024",
    phone: "(11) 91234-5678",
    verified: false,
  },
  {
    id: 3,
    name: "Mariana Costa",
    email: "mari.costa@email.com",
    vaga: "Recreador Esportivo",
    avatar: "MC",
    color: "bg-purple-100 text-purple-700",
    status: "Aprovado",
    appliedDate: "10 Abril, 2024",
    phone: "(11) 99876-5432",
    verified: true,
  },
  {
    id: 4,
    name: "João Pedro Alves",
    email: "jp.alves@email.com",
    vaga: "Professor de Futebol Infantil",
    avatar: "JP",
    color: "bg-orange-100 text-orange-700",
    status: "Rejeitado",
    appliedDate: "05 Abril, 2024",
    phone: "(11) 94567-8901",
    verified: false,
  },
  {
    id: 5,
    name: "Beatriz Souza",
    email: "bia.souza@email.com",
    vaga: "Técnico de Vôlei",
    avatar: "BS",
    color: "bg-pink-100 text-pink-700",
    status: "Pendente",
    appliedDate: "15 Abril, 2024",
    phone: "(11) 93456-7890",
    verified: true,
  },
];

export default function VoluntariosPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLTableRowElement | null)[]>([]);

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
    <div ref={containerRef} className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Voluntários</h1>
          <p className="text-slate-500 mt-1">Gerencie candidaturas e informações de contato da sua equipe voluntária.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nome, email ou vaga..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-medium">
          <Filter className="w-5 h-5" />
          Status
        </button>
      </div>

      {/* Voluntarios Table / List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-sm font-semibold border-b border-slate-100">
                <th className="px-6 py-4">Voluntário</th>
                <th className="px-6 py-4">Vaga Aplicada</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data da Inscrição</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {voluntariosList.map((voluntario, index) => (
                <tr 
                  key={voluntario.id} 
                  ref={el => { rowsRef.current[index] = el; }}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0", voluntario.color)}>
                        {voluntario.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                          {voluntario.name}
                          {voluntario.verified && (
                            <span className="inline-flex" title="Perfil verificado">
                              <BadgeCheck className="h-4 w-4 text-blue-500" aria-hidden />
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-slate-500">{voluntario.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-700 font-medium text-sm">{voluntario.vaga}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "px-3 py-1 rounded-full text-xs font-semibold border inline-flex items-center gap-1.5",
                      voluntario.status === "Aprovado" && "bg-emerald-50 text-emerald-600 border-emerald-100",
                      voluntario.status === "Pendente" && "bg-amber-50 text-amber-600 border-amber-100",
                      voluntario.status === "Rejeitado" && "bg-rose-50 text-rose-600 border-rose-100"
                    )}>
                      {voluntario.status === "Aprovado" && <ShieldCheck className="w-3.5 h-3.5" />}
                      {voluntario.status === "Rejeitado" && <ShieldAlert className="w-3.5 h-3.5" />}
                      {voluntario.status === "Pendente" && <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />}
                      {voluntario.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {voluntario.appliedDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Enviar Email">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Ligar">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors" title="Ver Perfil Completo">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

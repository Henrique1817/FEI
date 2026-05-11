"use client";

import React, { useEffect, useRef } from "react";
import { MoreHorizontal, MapPin, Clock, ArrowRight } from "lucide-react";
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
  },
  {
    id: 2,
    title: "Auxiliar de Natação",
    local: "Clube Municipal",
    time: "Terças e Quintas, 14:00 - 16:00",
    status: "Ativa",
    volunteers: 2,
    maxVolunteers: 2,
  },
  {
    id: 3,
    title: "Recreador Esportivo",
    local: "Parque da Juventude",
    time: "Domingos, 10:00 - 15:00",
    status: "Pausada",
    volunteers: 0,
    maxVolunteers: 3,
  },
];

export default function VagasList() {
  const listRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.fromTo(
      listRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo(
      itemsRef.current,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.4 }
    );
  }, []);

  return (
    <div ref={listRef} className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/50 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-slate-900">Vagas Recentes</h2>
        <button className="text-sm font-medium text-green-600 hover:text-green-700 flex items-center gap-1 group">
          Ver todas
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {vagas.map((vaga, index) => (
          <div
            key={vaga.id}
            ref={(el) => {
              itemsRef.current[index] = el;
            }}
            className="p-6 hover:bg-slate-50 transition-colors group flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold text-slate-900 text-lg group-hover:text-green-600 transition-colors">
                  {vaga.title}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    vaga.status === "Ativa"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {vaga.status}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {vaga.local}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {vaga.time}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
              <div className="flex flex-col items-start md:items-end">
                <span className="text-xs text-slate-500 font-medium mb-1">Voluntários</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        vaga.volunteers === vaga.maxVolunteers
                          ? "bg-green-500"
                          : "bg-blue-500"
                      }`}
                      style={{ width: `${(vaga.volunteers / vaga.maxVolunteers) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    {vaga.volunteers}/{vaga.maxVolunteers}
                  </span>
                </div>
              </div>

              <button className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

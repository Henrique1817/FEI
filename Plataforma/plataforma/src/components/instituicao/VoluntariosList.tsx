"use client";

import React, { useEffect, useRef } from "react";
import { Mail, Phone, CheckCircle, XCircle } from "lucide-react";
import { gsap } from "gsap";
import { clsx } from "clsx";

const voluntarios = [
  {
    id: 1,
    name: "Ana Silva",
    role: "Professor de Futebol Infantil",
    avatar: "AS",
    color: "bg-blue-100 text-blue-700",
    status: "Aprovado",
    date: "Hoje, 10:30",
  },
  {
    id: 2,
    name: "Carlos Mendes",
    role: "Auxiliar de Natação",
    avatar: "CM",
    color: "bg-emerald-100 text-emerald-700",
    status: "Pendente",
    date: "Ontem, 15:45",
  },
  {
    id: 3,
    name: "Mariana Costa",
    role: "Recreador Esportivo",
    avatar: "MC",
    color: "bg-purple-100 text-purple-700",
    status: "Aprovado",
    date: "04 Mai, 09:15",
  },
  {
    id: 4,
    name: "João Pedro",
    role: "Professor de Futebol Infantil",
    avatar: "JP",
    color: "bg-orange-100 text-orange-700",
    status: "Rejeitado",
    date: "02 Mai, 14:20",
  },
];

export default function VoluntariosList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.3 }
    );

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(1.5)", delay: 0.6 }
    );
  }, []);

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/50 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-slate-900">Candidaturas Recentes</h2>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        <div className="space-y-4">
          {voluntarios.map((voluntario, index) => (
            <div
              key={voluntario.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className="p-4 rounded-xl border border-slate-100 hover:border-green-200 hover:shadow-md transition-all duration-300 group bg-slate-50/50"
            >
              <div className="flex items-start gap-4">
                <div
                  className={clsx(
                    "w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
                    voluntario.color
                  )}
                >
                  {voluntario.avatar}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-slate-900 truncate">{voluntario.name}</h3>
                    <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{voluntario.date}</span>
                  </div>
                  
                  <p className="text-sm text-slate-500 truncate mb-3">{voluntario.role}</p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-colors">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-green-600 hover:border-green-200 transition-colors">
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {voluntario.status === "Pendente" ? (
                        <>
                          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 text-xs font-semibold transition-colors">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Aprovar
                          </button>
                          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-colors">
                            <XCircle className="w-3.5 h-3.5" />
                            Recusar
                          </button>
                        </>
                      ) : (
                        <span
                          className={clsx(
                            "px-3 py-1 rounded-lg text-xs font-semibold border",
                            voluntario.status === "Aprovado"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                              : "bg-rose-50 text-rose-600 border-rose-100"
                          )}
                        >
                          {voluntario.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <button className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-200 text-slate-500 font-medium hover:border-green-400 hover:text-green-600 hover:bg-green-50 transition-all duration-300">
          Ver todos os voluntários
        </button>
      </div>
    </div>
  );
}

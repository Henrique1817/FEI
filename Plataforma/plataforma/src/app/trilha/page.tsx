"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, Lock, Star, ChevronRight, MapPin, Calendar } from "lucide-react";
import { clsx } from "clsx";

gsap.registerPlugin(ScrollTrigger);

const MISSIONS = [
  {
    id: 1,
    title: "Professor de Futebol Infantil",
    institution: "Instituto Asas do Bem",
    local: "Quadra Comunitária - Zona Sul",
    date: "Sábados, 09:00 - 12:00",
    xp: "+50 XP",
    status: "completed", // completed, available, locked
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop",
    color: "from-green-400 to-emerald-600",
    light: "bg-green-100 text-green-700 border-green-200"
  },
  {
    id: 2,
    title: "Auxiliar de Natação",
    institution: "Clube Municipal Base",
    local: "Piscina Pública Central",
    date: "Terças e Quintas, 14:00 - 16:00",
    xp: "+75 XP",
    status: "available",
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154fa6?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-400 to-cyan-600",
    light: "bg-blue-100 text-blue-700 border-blue-200"
  },
  {
    id: 3,
    title: "Recreador Esportivo",
    institution: "Associação Viver Bem",
    local: "Parque da Juventude",
    date: "Domingos, 10:00 - 15:00",
    xp: "+100 XP",
    status: "locked",
    image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?q=80&w=800&auto=format&fit=crop",
    color: "from-purple-400 to-indigo-600",
    light: "bg-slate-100 text-slate-500 border-slate-200"
  },
  {
    id: 4,
    title: "Monitor de Basquete",
    institution: "Projeto Cestas do Futuro",
    local: "Ginásio Poliesportivo",
    date: "Segundas e Quartas",
    xp: "+120 XP",
    status: "locked",
    image: "https://images.unsplash.com/photo-1519861531473-920026073fdc?q=80&w=800&auto=format&fit=crop",
    color: "from-orange-400 to-red-600",
    light: "bg-slate-100 text-slate-500 border-slate-200"
  }
];

export default function MissionMapPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation
      gsap.fromTo(
        ".hero-element",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      // SVG Path Drawing Animation
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".map-container",
            start: "top center",
            end: "bottom center",
            scrub: 1,
          }
        });
      }

      // Mission Nodes Animation
      gsap.utils.toArray(".mission-node").forEach((node: any, i) => {
        gsap.fromTo(
          node,
          { opacity: 0, scale: 0.8, y: 50 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: node,
              start: "top 80%",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen pb-32 overflow-hidden bg-slate-50">
      
      {/* Decorative ambient background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-green-100/50 via-slate-50 to-slate-50 pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[60%] rounded-full bg-blue-200/20 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <div className="relative pt-20 pb-16 px-4 md:px-8 max-w-4xl mx-auto text-center z-10">
        <div className="hero-element inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-700 shadow-sm mb-6">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          Bem-vindo à sua jornada de impacto
        </div>
        <h1 className="hero-element text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
          Mapa de <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Missões</span>
        </h1>
        <p className="hero-element text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Descubra novas oportunidades de voluntariado, ganhe experiência e transforme a vida de milhares de crianças através do esporte. O seu próximo desafio aguarda.
        </p>
      </div>

      {/* Map Container */}
      <div className="map-container relative max-w-5xl mx-auto px-4 md:px-8 mt-12 z-10">
        
        {/* The Connection Path (Visible on Desktop mostly) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 hidden md:block">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 4 1000">
            <path
              ref={pathRef}
              d="M2,0 L2,1000"
              stroke="url(#gradient)"
              strokeWidth="4"
              strokeDasharray="8 8"
              fill="none"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Missions Loop */}
        <div className="relative space-y-12 md:space-y-32">
          {MISSIONS.map((mission, index) => {
            const isLeft = index % 2 === 0;
            const isAvailable = mission.status === "available";
            const isCompleted = mission.status === "completed";
            const isLocked = mission.status === "locked";

            return (
              <div key={mission.id} className={clsx("mission-node flex flex-col md:flex-row items-center gap-8 md:gap-16", isLeft ? "md:flex-row" : "md:flex-row-reverse")}>
                
                {/* Visual Image Side */}
                <div className="w-full md:w-1/2 relative group perspective-1000">
                  <div className={clsx(
                    "relative aspect-video md:aspect-square lg:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-700 ease-out group-hover:rotate-y-6 group-hover:scale-[1.02]",
                    isLocked && "grayscale opacity-70"
                  )}>
                    <div className={clsx("absolute inset-0 bg-gradient-to-br opacity-40 mix-blend-multiply z-10", mission.color)} />
                    <img 
                      src={mission.image} 
                      alt={mission.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Floating XP Badge */}
                    <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl font-bold text-sm shadow-lg border border-white/20">
                      {mission.xp}
                    </div>

                    {/* Status Overlay */}
                    {isCompleted && (
                      <div className="absolute inset-0 z-30 flex items-center justify-center bg-green-900/40 backdrop-blur-sm">
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_40px_rgba(34,197,94,0.5)]">
                          <CheckCircle className="w-10 h-10" />
                        </div>
                      </div>
                    )}
                    {isLocked && (
                      <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-white shadow-lg">
                          <Lock className="w-8 h-8" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Node Center Dot (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-50 items-center justify-center shadow-xl z-20 transition-all duration-300"
                  style={{ backgroundColor: isCompleted ? '#22c55e' : isAvailable ? '#3b82f6' : '#94a3b8' }}
                >
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className={clsx(
                    "p-8 rounded-[2rem] bg-white border shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300",
                    isAvailable ? "border-blue-200 hover:shadow-[0_20px_40px_rgba(59,130,246,0.1)] hover:border-blue-300" : 
                    isCompleted ? "border-green-200" : "border-slate-100"
                  )}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={clsx("px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider", mission.light)}>
                        {mission.status === "completed" ? "Concluída" : mission.status === "available" ? "Missão Aberta" : "Bloqueada"}
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{mission.title}</h2>
                    <p className="text-slate-500 font-medium mb-6">{mission.institution}</p>

                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-slate-400" />
                        </div>
                        {mission.local}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-slate-400" />
                        </div>
                        {mission.date}
                      </div>
                    </div>

                    <button 
                      disabled={isLocked || isCompleted}
                      className={clsx(
                        "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-300",
                        isAvailable 
                          ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0"
                          : isCompleted
                          ? "bg-green-50 text-green-700 border border-green-200 cursor-default"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      )}
                    >
                      {isAvailable ? (
                        <>Aceitar Missão <ChevronRight className="w-5 h-5" /></>
                      ) : isCompleted ? (
                        <>Missão Cumprida <CheckCircle className="w-5 h-5" /></>
                      ) : (
                        <>Aguardando Nível <Lock className="w-5 h-5" /></>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

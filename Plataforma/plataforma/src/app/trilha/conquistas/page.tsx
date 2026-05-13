"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  Trophy,
  Star,
  Flame,
  Target,
  Heart,
  Medal,
  Lock,
  Sparkles,
} from "lucide-react";
import { clsx } from "clsx";

/** Alinhado ao resumo do header da trilha (nível / XP) — futuramente pode vir do backend. */
const VOLUNTEER_PROGRESS = { level: 3, currentXp: 350, nextLevelXp: 500 };

const ACHIEVEMENTS = [
  {
    id: "first-mission",
    title: "Primeira asa",
    description: "Conclua sua primeira missão na plataforma.",
    xp: 50,
    icon: Star,
    status: "unlocked" as const,
    unlockedAt: "Maio 2026",
  },
  {
    id: "streak",
    title: "Constância",
    description: "Participe de ações em três semanas seguidas.",
    xp: 120,
    icon: Flame,
    status: "in_progress" as const,
    progress: 0.45,
  },
  {
    id: "mentor",
    title: "Mentor do esporte",
    description: "Apoie duas turmas diferentes em projetos distintos.",
    xp: 200,
    icon: Medal,
    status: "locked" as const,
  },
  {
    id: "community",
    title: "Voz da comunidade",
    description: "Deixe feedback construtivo após cinco missões.",
    xp: 80,
    icon: Heart,
    status: "locked" as const,
  },
  {
    id: "precision",
    title: "No alvo",
    description: "Cumpra 100% dos horários confirmados por um mês.",
    xp: 150,
    icon: Target,
    status: "locked" as const,
  },
  {
    id: "legend",
    title: "Lenda Asas",
    description: "Acumule 2000 XP e inspire outros voluntários.",
    xp: 500,
    icon: Sparkles,
    status: "locked" as const,
  },
];

export default function ConquistasPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".conq-hero",
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.12, ease: "power3.out" }
      );
      gsap.fromTo(
        ".conq-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.15,
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const unlocked = ACHIEVEMENTS.filter((a) => a.status === "unlocked").length;
  const xpToNext = Math.max(0, VOLUNTEER_PROGRESS.nextLevelXp - VOLUNTEER_PROGRESS.currentXp);
  const levelPct =
    (VOLUNTEER_PROGRESS.currentXp / VOLUNTEER_PROGRESS.nextLevelXp) * 100;

  return (
    <div ref={rootRef} className="relative min-h-screen pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-amber-100/40 via-green-50/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-10 md:px-8 md:pt-14">
        <div className="conq-hero mb-2 inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-white/90 px-4 py-2 text-sm font-semibold text-amber-800 shadow-sm">
          <Trophy className="h-4 w-4 text-amber-500" />
          Conquistas e recompensas
        </div>
        <h1 className="conq-hero text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Sua vitrine de{" "}
          <span className="bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent">
            impacto
          </span>
        </h1>
        <p className="conq-hero mt-4 max-w-2xl text-lg text-slate-500">
          Cada missão concluída aproxima você de novas medalhas e bônus de XP. Continue
          a jornada no mapa de missões para desbloquear tudo.
        </p>

        <div className="conq-hero mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Nível</p>
            <p className="mt-1 text-3xl font-bold text-green-600">{VOLUNTEER_PROGRESS.level}</p>
            <p className="mt-2 text-sm text-slate-500">Progresso até o próximo nível</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-green-100">
              <div
                className="h-full rounded-full bg-green-500 transition-all"
                style={{ width: `${Math.min(100, levelPct)}%` }}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">XP total</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{VOLUNTEER_PROGRESS.currentXp}</p>
            <p className="mt-2 text-sm text-slate-500">Faltam {xpToNext} XP para o nível {VOLUNTEER_PROGRESS.level + 1}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Medalhas</p>
            <p className="mt-1 text-3xl font-bold text-amber-600">
              {unlocked}
              <span className="text-lg font-semibold text-slate-400">/{ACHIEVEMENTS.length}</span>
            </p>
            <p className="mt-2 text-sm text-slate-500">Conquistas desbloqueadas</p>
          </div>
        </div>

        <h2 className="conq-hero mt-14 text-xl font-bold text-slate-900 md:text-2xl">Todas as conquistas</h2>
        <div className="conq-hero mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon;
            const locked = item.status === "locked";
            const inProgress = item.status === "in_progress";

            return (
              <article
                key={item.id}
                className={clsx(
                  "conq-card group relative flex flex-col overflow-hidden rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition duration-300 hover:-translate-y-1",
                  locked
                    ? "border-slate-100 opacity-80"
                    : inProgress
                      ? "border-blue-200 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(59,130,246,0.12)]"
                      : "border-green-200 hover:border-green-300 hover:shadow-[0_20px_40px_rgba(34,197,94,0.15)]"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={clsx(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                      locked
                        ? "border-slate-200 bg-slate-50 text-slate-400"
                        : inProgress
                          ? "border-blue-200 bg-blue-50 text-blue-600"
                          : "border-green-200 bg-green-50 text-green-600"
                    )}
                  >
                    {locked ? <Lock className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                  </div>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide",
                      locked && "bg-slate-100 text-slate-500",
                      inProgress && "bg-blue-100 text-blue-700",
                      item.status === "unlocked" && "bg-green-100 text-green-700"
                    )}
                  >
                    {locked ? "Bloqueada" : inProgress ? "Em progresso" : "Desbloqueada"}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>

                {item.status === "unlocked" && "unlockedAt" in item && (
                  <p className="mt-3 text-xs font-medium text-green-600">Desbloqueada em {item.unlockedAt}</p>
                )}

                {inProgress && "progress" in item && (
                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
                      <span>Progresso</span>
                      <span>{Math.round(item.progress * 100)}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{ width: `${item.progress * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Recompensa</span>
                  <span className="rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-700">+{item.xp} XP</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

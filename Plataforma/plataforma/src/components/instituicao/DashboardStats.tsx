"use client";

import React, { useEffect, useRef } from "react";
import { Users, Briefcase, TrendingUp, CalendarCheck } from "lucide-react";
import { gsap } from "gsap";
import { clsx } from "clsx";

const statItems = [
  {
    title: "Vagas Ativas",
    value: "12",
    icon: Briefcase,
    trend: "+2 nesta semana",
    trendUp: true,
    color: "bg-blue-500",
    light: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    title: "Total de Voluntários",
    value: "148",
    icon: Users,
    trend: "+15% neste mês",
    trendUp: true,
    color: "bg-green-500",
    light: "bg-green-50",
    text: "text-green-600",
  },
  {
    title: "Vagas Preenchidas",
    value: "86%",
    icon: TrendingUp,
    trend: "+5% desde o último mês",
    trendUp: true,
    color: "bg-purple-500",
    light: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    title: "Eventos Concluídos",
    value: "34",
    icon: CalendarCheck,
    trend: "2 pendentes",
    trendUp: false,
    color: "bg-orange-500",
    light: "bg-orange-50",
    text: "text-orange-600",
  },
];

export default function DashboardStats() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.2)",
      }
    );
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {statItems.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={index}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group"
          >
            <div className="flex justify-between items-start mb-4">
              <div
                className={clsx(
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                  stat.light,
                  stat.text
                )}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>
            
            <h3 className="text-slate-500 font-medium text-sm mb-1">{stat.title}</h3>
            <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
            
            <div className="flex items-center text-xs font-medium">
              <span
                className={clsx(
                  "px-2 py-1 rounded-md",
                  stat.trendUp
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-slate-100 text-slate-500"
                )}
              >
                {stat.trend}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

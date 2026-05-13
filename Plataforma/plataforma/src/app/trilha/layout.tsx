"use client";

import React, { ReactNode, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Map, Trophy, User, LogOut } from "lucide-react";
import { clsx } from "clsx";

type ProfileRoleRow = { role: "empresa" | "voluntario" };

export default function TrilhaLayout({ children }: { children: ReactNode }) {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      if (!supabase) return;

      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        router.push("/auth/login");
        return;
      }

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("role")
        .eq("id", userData.user.id)
        .maybeSingle<ProfileRoleRow>();

      if (!profile || profile.role !== "voluntario") {
        router.push("/instituicao");
      } else {
        setLoading(false);
      }
    }

    checkAuth();
  }, [supabase, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
      </div>
    );
  }

  const navItems = [
    { label: "Mapa de Missões", href: "/trilha", icon: Map },
    { label: "Conquistas", href: "/trilha/conquistas", icon: Trophy },
    { label: "Meu Perfil", href: "/trilha/perfil", icon: User },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Volunteer Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">Asas<span className="text-green-600">Voluntário</span></span>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            {navItems.map(item => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300",
                    isActive ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-green-50 rounded-full border border-green-100">
              <span className="text-sm font-semibold text-green-700">Nível 3</span>
              <div className="w-16 h-2 bg-green-200 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-green-500 rounded-full" />
              </div>
              <span className="text-xs font-bold text-green-600">350 XP</span>
            </div>

            <button className="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Sair">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-20">
        {children}
      </main>
    </div>
  );
}

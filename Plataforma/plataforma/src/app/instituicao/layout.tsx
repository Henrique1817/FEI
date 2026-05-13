"use client";

import React, { ReactNode, useEffect, useState } from "react";
import Sidebar from "@/components/instituicao/Sidebar";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";

type ProfileRoleRow = { role: "empresa" | "voluntario" };

export default function InstituicaoLayout({ children }: { children: ReactNode }) {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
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

      if (!profile || profile.role !== "empresa") {
        router.push("/trilha"); // Redireciona não-empresas para fora
      } else {
        setLoading(false);
      }
    }

    checkAuth();
  }, [supabase, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
            <Building2 className="w-8 h-8" />
          </div>
          <p className="text-slate-500 font-medium">Verificando acessos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-slate-50 relative z-0">
        {/* Decorative ambient background */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-green-50 to-transparent -z-10" />
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

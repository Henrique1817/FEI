"use client";

import { FormEvent, useEffect, useState, useRef } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { Building2, UserCircle, Briefcase, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { gsap } from "gsap";
import { clsx } from "clsx";

type Role = "empresa" | "voluntario";

type ProfileRow = {
  role: Role;
  nome: string;
  email: string;
  cpf: string | null;
  cnpj: string | null;
  descricao: string;
  motivo_apoio: string | null;
  is_profile_complete: boolean;
};

export default function CompleteProfileForm() {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("voluntario");
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [descricao, setDescricao] = useState("");
  const [motivoApoio, setMotivoApoio] = useState("");

  useEffect(() => {
    async function bootstrap() {
      if (!supabase) {
        setError("Configuração do Supabase ausente.");
        setLoading(false);
        return;
      }

      const { data: userData, error: userError } = await supabase.auth.getUser();

      if (userError || !userData.user) {
        setError("Você precisa estar logado para completar o perfil.");
        setLoading(false);
        return;
      }

      setUserId(userData.user.id);
      setEmail(userData.user.email ?? "");

      const { data: profile, error: profileError } = await supabase
        .from("user_profiles")
        .select("role,nome,email,cpf,cnpj,descricao,motivo_apoio,is_profile_complete")
        .eq("id", userData.user.id)
        .maybeSingle<ProfileRow>();

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }

      if (profile) {
        setRole(profile.role);
        setNome(profile.nome ?? "");
        setCpf(profile.cpf ?? "");
        setCnpj(profile.cnpj ?? "");
        setDescricao(
          profile.descricao === "Perfil pendente de complemento."
            ? ""
            : profile.descricao ?? ""
        );
        setMotivoApoio(profile.motivo_apoio ?? "");
      }

      setLoading(false);
    }

    bootstrap();
  }, [supabase]);

  useEffect(() => {
    if (!loading && formRef.current) {
      gsap.fromTo(
        formRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
      
      const elements = formRef.current.querySelectorAll(".stagger-el");
      gsap.fromTo(
        elements,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.2 }
      );
    }
  }, [loading]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (!userId || !supabase) {
      setError("Sessão inválida ou erro de configuração.");
      return;
    }

    if (role === "voluntario" && !cpf.trim()) {
      setError("Informe o CPF para perfil de voluntário.");
      return;
    }

    if (role === "empresa" && !cnpj.trim()) {
      setError("Informe o CNPJ para perfil de empresa.");
      return;
    }

    if (!descricao.trim()) {
      setError("Informe uma breve descrição dos afazeres.");
      return;
    }

    setSaving(true);

    const payload = {
      id: userId,
      role,
      nome,
      email,
      cpf: role === "voluntario" ? cpf : null,
      cnpj: role === "empresa" ? cnpj : null,
      descricao,
      motivo_apoio: motivoApoio || null,
      is_profile_complete: true,
    };

    const { error: upsertError } = await supabase
      .from("user_profiles")
      .upsert(payload as never, { onConflict: "id" });

    if (upsertError) {
      setError(upsertError.message);
      setSaving(false);
      return;
    }

    setMessage("Perfil concluído! Redirecionando...");
    
    // Animate exit then redirect
    if (formRef.current) {
      gsap.to(formRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          if (role === "empresa") {
            router.push("/instituicao");
          } else {
            router.push("/trilha");
          }
        }
      });
    } else {
      if (role === "empresa") {
        router.push("/instituicao");
      } else {
        router.push("/trilha");
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div ref={formRef} className="rounded-[2rem] border border-slate-100 bg-white/80 backdrop-blur-xl p-8 shadow-[0_20px_60px_rgb(0,0,0,0.05)] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="relative z-10 stagger-el">
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600">
          <Briefcase className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Configure seu Perfil</h1>
        <p className="mt-2 text-slate-500">
          Quase lá! Precisamos de mais alguns detalhes para personalizar sua experiência na plataforma.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 relative z-10">
        
        {/* Role Selection */}
        <div className="stagger-el">
          <label className="block text-sm font-semibold text-slate-700 mb-3">Eu sou um(a)</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setRole("voluntario")}
              className={clsx(
                "flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left",
                role === "voluntario"
                  ? "border-green-500 bg-green-50 text-green-700"
                  : "border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50"
              )}
            >
              <UserCircle className={clsx("w-6 h-6", role === "voluntario" ? "text-green-600" : "text-slate-400")} />
              <div>
                <div className="font-semibold">Voluntário</div>
                <div className={clsx("text-xs", role === "voluntario" ? "text-green-600/80" : "text-slate-400")}>Quero ajudar</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole("empresa")}
              className={clsx(
                "flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left",
                role === "empresa"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50"
              )}
            >
              <Building2 className={clsx("w-6 h-6", role === "empresa" ? "text-blue-600" : "text-slate-400")} />
              <div>
                <div className="font-semibold">Instituição</div>
                <div className={clsx("text-xs", role === "empresa" ? "text-blue-600/80" : "text-slate-400")}>Ofereço vagas</div>
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-el">
          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
            Nome Completo / Razão Social
            <input
              required
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
              placeholder="Digite seu nome..."
            />
          </label>

          {role === "empresa" ? (
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              CNPJ
              <input
                required
                value={cnpj}
                onChange={(event) => setCnpj(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                placeholder="00.000.000/0000-00"
              />
            </label>
          ) : (
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              CPF
              <input
                required
                value={cpf}
                onChange={(event) => setCpf(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                placeholder="000.000.000-00"
              />
            </label>
          )}
        </div>

        <label className="block space-y-1.5 text-sm font-semibold text-slate-700 stagger-el">
          Email de Contato
          <input
            value={email}
            disabled
            className="w-full rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-slate-500 cursor-not-allowed"
          />
        </label>

        <label className="block space-y-1.5 text-sm font-semibold text-slate-700 stagger-el">
          Breve descrição
          <textarea
            required
            rows={3}
            value={descricao}
            onChange={(event) => setDescricao(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 resize-none"
            placeholder={role === "empresa" ? "Descreva o que sua instituição faz..." : "Fale um pouco sobre você e suas habilidades..."}
          />
        </label>

        <label className="block space-y-1.5 text-sm font-semibold text-slate-700 stagger-el">
          Por que decidiu se juntar a nós? (Opcional)
          <textarea
            rows={2}
            value={motivoApoio}
            onChange={(event) => setMotivoApoio(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 resize-none"
            placeholder="Qual o seu principal objetivo na plataforma?"
          />
        </label>

        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-xl stagger-el">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
        
        {message && (
          <div className="flex items-center gap-2 p-4 bg-green-50 text-green-700 rounded-xl stagger-el">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{message}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3.5 text-sm font-bold text-white transition-all hover:bg-green-700 hover:shadow-lg hover:shadow-green-600/20 active:translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none stagger-el"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              <FileText className="w-4 h-4" />
              Finalizar e Entrar
            </>
          )}
        </button>
      </form>
    </div>
  );
}

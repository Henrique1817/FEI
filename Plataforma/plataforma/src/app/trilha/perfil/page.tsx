"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { gsap } from "gsap";
import {
  UserCircle,
  Mail,
  FileText,
  Save,
  AlertCircle,
  CheckCircle2,
  Camera,
} from "lucide-react";

type ProfileRow = {
  role: "voluntario" | "empresa";
  nome: string;
  email: string;
  cpf: string | null;
  descricao: string;
  motivo_apoio: string | null;
  is_profile_complete: boolean;
};

export default function VoluntarioPerfilPage() {
  const supabase = getSupabaseBrowserClient();
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [descricao, setDescricao] = useState("");
  const [motivoApoio, setMotivoApoio] = useState("");
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    async function load() {
      if (!supabase) {
        setError("Configuração do Supabase ausente.");
        setLoading(false);
        return;
      }

      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) {
        setError("Sessão não encontrada.");
        setLoading(false);
        return;
      }

      setUserId(userData.user.id);
      setEmail(userData.user.email ?? "");

      const { data: profile, error: profileError } = await supabase
        .from("user_profiles")
        .select("role,nome,email,cpf,descricao,motivo_apoio,is_profile_complete")
        .eq("id", userData.user.id)
        .maybeSingle<ProfileRow>();

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }

      if (profile) {
        if (profile.role !== "voluntario") {
          setAccessDenied(true);
          setLoading(false);
          return;
        }
        setNome(profile.nome ?? "");
        setCpf(profile.cpf ?? "");
        setDescricao(
          profile.descricao === "Perfil pendente de complemento."
            ? ""
            : profile.descricao ?? ""
        );
        setMotivoApoio(profile.motivo_apoio ?? "");
      }

      setLoading(false);
    }

    load();
  }, [supabase]);

  useEffect(() => {
    if (!loading && containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }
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

    if (!cpf.trim()) {
      setError("Informe o CPF.");
      return;
    }
    if (!descricao.trim()) {
      setError("Informe uma breve descrição.");
      return;
    }

    setSaving(true);

    const payload = {
      id: userId,
      role: "voluntario" as const,
      nome,
      email,
      cpf,
      cnpj: null as string | null,
      descricao,
      motivo_apoio: motivoApoio.trim() || null,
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

    setMessage("Perfil atualizado com sucesso.");
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
      </div>
    );
  }

  if (accessDenied) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">Esta página é apenas para perfis de voluntário.</p>
        </div>
      </div>
    );
  }

  if (error && !userId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="mx-auto max-w-4xl space-y-8 px-4 py-10 md:px-8 md:py-14">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Meu perfil</h1>
        <p className="mt-1 text-slate-500">
          Dados usados pela ONG para contato e para combinar você às missões certas.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="relative h-40 bg-gradient-to-r from-green-400 to-emerald-600">
          <button
            type="button"
            className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-black/20 p-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/40"
            title="Em breve"
          >
            <Camera className="h-4 w-4" />
            <span className="hidden sm:inline">Alterar capa</span>
          </button>
        </div>

        <div className="relative px-6 pb-8 pt-0 md:px-10">
          <div className="-mt-12 mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-white shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-green-50 text-green-600">
              <UserCircle className="h-12 w-12" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                Nome completo
                <input
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  placeholder="Seu nome"
                />
              </label>
              <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
                CPF
                <input
                  required
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  placeholder="000.000.000-00"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                E-mail
              </span>
              <input
                value={email}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-slate-500"
              />
              <span className="text-xs font-normal text-slate-400">
                O e-mail vem da sua conta de login e não pode ser alterado aqui.
              </span>
            </label>

            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              Sobre você e suas habilidades
              <textarea
                required
                rows={4}
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                placeholder="Conte em poucas linhas sua experiência e o que você pode somar nas ações."
              />
            </label>

            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
              Por que você apoia a causa? (opcional)
              <textarea
                rows={2}
                value={motivoApoio}
                onChange={(e) => setMotivoApoio(e.target.value)}
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                placeholder="Objetivo ou motivação na plataforma"
              />
            </label>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {message && (
              <div className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-green-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <p className="text-sm font-medium">{message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3.5 text-sm font-bold text-white transition-all hover:bg-green-700 hover:shadow-lg hover:shadow-green-600/20 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Salvar alterações
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <p className="flex items-start gap-2 text-sm text-slate-500">
        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
        As mesmas informações podem ser solicitadas no cadastro inicial; mantê-las atualizadas
        ajuda a equipe a combinar você às vagas certas.
      </p>
    </div>
  );
}

"use client";

import { FormEvent, useMemo, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type Role = "empresa" | "voluntario";

type RegisterFormProps = {
  role: Role;
};

export default function RegisterForm({ role }: RegisterFormProps) {
  const supabase = getSupabaseBrowserClient();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cpf, setCpf] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [descricao, setDescricao] = useState("");
  const [motivoApoio, setMotivoApoio] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const title = useMemo(
    () => (role === "empresa" ? "Cadastro de Empresa" : "Cadastro de Voluntário"),
    [role]
  );

  const isEmpresa = role === "empresa";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!supabase) {
      setError("Configuração do Supabase ausente. Defina as variáveis no .env.local.");
      return;
    }

    event.preventDefault();
    setError(null);
    setMessage(null);

    if (senha.length < 6) {
      setError("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    if (isEmpresa && !cnpj.trim()) {
      setError("Informe o CNPJ da empresa.");
      return;
    }

    if (!isEmpresa && !cpf.trim()) {
      setError("Informe o CPF do voluntário.");
      return;
    }

    setLoading(true);

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password: senha,
      options: {
        data: {
          role,
          nome,
          descricao,
          motivo_apoio: motivoApoio,
          cpf: isEmpresa ? null : cpf,
          cnpj: isEmpresa ? cnpj : null,
        },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    setMessage("Cadastro realizado. Verifique seu email para confirmar a conta.");
  }

  async function handleGoogleSignIn() {
    if (!supabase) {
      setError("Configuração do Supabase ausente. Defina as variáveis no .env.local.");
      return;
    }

    setError(null);
    setMessage(null);

    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/completar-perfil`
        : undefined;

    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (googleError) {
      setError(googleError.message);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8">
      <h1 className="text-3xl font-bold tracking-tight text-ink">{title}</h1>
      <p className="mt-2 text-sm text-muted">
        Preencha os dados essenciais para participar da plataforma Asas no Esporte.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-1 text-sm">
          Nome
          <input
            required
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
          />
        </label>

        <label className="grid gap-1 text-sm">
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
          />
        </label>

        <label className="grid gap-1 text-sm">
          Senha
          <input
            required
            type="password"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
          />
        </label>

        {isEmpresa ? (
          <label className="grid gap-1 text-sm">
            CNPJ
            <input
              required
              value={cnpj}
              onChange={(event) => setCnpj(event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
            />
          </label>
        ) : (
          <label className="grid gap-1 text-sm">
            CPF
            <input
              required
              value={cpf}
              onChange={(event) => setCpf(event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
            />
          </label>
        )}

        <label className="grid gap-1 text-sm">
          Breve descrição dos afazeres
          <textarea
            required
            value={descricao}
            onChange={(event) => setDescricao(event.target.value)}
            rows={4}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
          />
        </label>

        <label className="grid gap-1 text-sm">
          Por que decidiu apoiar o programa? (opcional)
          <textarea
            value={motivoApoio}
            onChange={(event) => setMotivoApoio(event.target.value)}
            rows={3}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-brand-soft/20 focus:ring-4"
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {message ? <p className="text-sm text-green-700">{message}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand/90 disabled:opacity-60"
        >
          {loading ? "Cadastrando..." : "Criar conta"}
        </button>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand hover:text-brand"
        >
          Cadastrar ou entrar com Google
        </button>
      </form>
    </div>
  );
}

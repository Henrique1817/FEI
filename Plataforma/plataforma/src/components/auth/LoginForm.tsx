"use client";

import { FormEvent, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const supabase = getSupabaseBrowserClient();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    if (!supabase) {
      setError("Configuração do Supabase ausente. Defina as variáveis no .env.local.");
      return;
    }

    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });

    setLoading(false);

    if (loginError) {
      setError(loginError.message);
      return;
    }

    setMessage("Login realizado com sucesso. Redirecionando...");

    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) {
      router.push("/auth/completar-perfil");
      return;
    }

    const { data: profile } = await supabase
      .from("user_profiles")
      .select("role, is_profile_complete")
      .eq("id", userId)
      .maybeSingle<{ role: "empresa" | "voluntario"; is_profile_complete: boolean }>();

    if (!profile || !profile.is_profile_complete) {
      router.push("/auth/completar-perfil");
    } else if (profile.role === "empresa") {
      router.push("/instituicao");
    } else {
      router.push("/trilha"); // Or whatever the volunteer dashboard is
    }
  }

  async function handleGoogleLogin() {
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
      options: { redirectTo },
    });

    if (googleError) {
      setError(googleError.message);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8">
      <h1 className="text-3xl font-bold tracking-tight text-ink">Login</h1>
      <p className="mt-2 text-sm text-muted">
        Entre com email e senha ou use o Google para acessar a plataforma.
      </p>

      <form onSubmit={handleLogin} className="mt-6 grid gap-4">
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

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {message ? <p className="text-sm text-green-700">{message}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand/90 disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand hover:text-brand"
        >
          Entrar com Google
        </button>
      </form>
    </div>
  );
}

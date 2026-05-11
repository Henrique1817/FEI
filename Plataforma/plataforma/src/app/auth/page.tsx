import Link from "next/link";
export default function AuthPage() {

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-4 py-16 md:px-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-soft">Asas no Esporte</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">Acesso à plataforma</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Escolha o tipo de cadastro para continuar ou entre em uma conta existente.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 p-5">
            <h2 className="text-lg font-semibold text-ink">Empresa</h2>
            <p className="mt-2 text-sm text-muted">
              Cadastre projetos sociais, informe metas e conecte colaboradores voluntários às ações da ONG.
            </p>
            <Link
              href="/auth/cadastro/empresa"
              className="mt-4 block w-full rounded-xl bg-brand px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Cadastrar empresa
            </Link>
          </article>

          <article className="rounded-2xl border border-slate-200 p-5">
            <h2 className="text-lg font-semibold text-ink">Voluntário</h2>
            <p className="mt-2 text-sm text-muted">
              Descubra projetos disponíveis, escolha por área de interesse e registre sua inscrição.
            </p>
            <Link
              href="/auth/cadastro/voluntario"
              className="mt-4 block w-full rounded-xl border border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-900"
            >
              Cadastrar voluntário
            </Link>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/auth/login" className="text-sm font-medium text-brand hover:underline">
            Já tenho conta (login)
          </Link>
          <Link href="/auth/completar-perfil" className="text-sm font-medium text-brand hover:underline">
            Completar perfil Google
          </Link>
          <Link href="/" className="text-sm font-medium text-brand hover:underline">
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    </main>
  );
}

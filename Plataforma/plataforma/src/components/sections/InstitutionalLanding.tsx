"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const socialTechCriteria = [
  "Simplicidade",
  "Baixo custo",
  "Fácil aplicabilidade",
  "Replicabilidade",
  "Impacto social",
];

const featuredProjects = [
  {
    title: "Esporte e Educação",
    image: "/Esporte_e_Educação_202605061316.jpeg",
    alt: "Estudante-atleta estudando na biblioteca com material escolar e basquete",
    caption: "Acadêmicos e esporte lado a lado para formar cidadãos completos.",
  },
  {
    title: "Reforço Comunitário",
    image: "/Reforço_Comunitário_202605061319.jpeg",
    alt: "Grupo celebrando marco de recuperação em horta comunitária",
    caption: "Apoio mútuo e fortalecimento de vínculos nas comunidades atendidas.",
  },
  {
    title: "Eventos Solidários",
    image: "/Substituir_patrocinador_por_Asas._202605061319.jpeg",
    alt: "Participantes da caminhada solidária Asas do Esporte no parque",
    caption: "Mobilização e arrecadação em eventos que unem esporte e solidariedade.",
  },
] as const;

export default function InstitutionalLanding() {
  const scope = useRef<HTMLDivElement>(null);

  const animateClick = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return;
    gsap.fromTo(
      target,
      { scale: 1 },
      { scale: 0.96, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.out" }
    );
  };

  useGSAP(
    () => {
      gsap.from("[data-animate='fade-up']", {
        y: 28,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
      });

      gsap.to("[data-loop='float']", {
        y: -10,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2,
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="relative overflow-hidden">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
          <span className="text-sm font-semibold tracking-tight text-brand md:text-base">
            Asas no Esporte
          </span>
          <nav className="flex items-center gap-3 text-sm">
            <a href="#criterios" className="text-slate-600 hover:text-slate-900">
              Critérios
            </a>
            <a href="#como-funciona" className="text-slate-600 hover:text-slate-900">
              Como funciona
            </a>
            <Link
              href="/auth"
              onClick={(event) => animateClick(event.currentTarget)}
              className="rounded-full bg-brand px-4 py-2 font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-brand/90 hover:shadow-[0_12px_30px_-16px_rgba(34,197,94,0.75)]"
            >
              Entrar
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-16 pt-14 md:px-6 md:pt-20">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <p data-animate="fade-up" className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-soft">
              Plataforma de impacto social
            </p>
            <h1 data-animate="fade-up" className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
              Conectamos empresas e voluntários aos projetos da ONG Asas no Esporte
            </h1>
            <p data-animate="fade-up" className="max-w-xl text-lg text-muted">
              Um ambiente simples e escalável para cadastrar projetos sociais, atrair apoio corporativo e facilitar o ingresso de voluntários nas ações que transformam a vida de crianças.
            </p>
            <div data-animate="fade-up" className="flex flex-wrap gap-3">
              <Link
                href="/auth?tipo=empresa"
                onClick={(event) => animateClick(event.currentTarget)}
                className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-brand/90 hover:shadow-[0_20px_40px_-22px_rgba(20,83,45,0.8)]"
              >
                Sou empresa
              </Link>
              <Link
                href="/auth?tipo=voluntario"
                onClick={(event) => animateClick(event.currentTarget)}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)]"
              >
                Sou voluntário
              </Link>
            </div>
          </div>

          <div
            data-animate="fade-up"
            data-loop="float"
            className="rounded-3xl border border-slate-200 bg-white/90 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgba(15,23,42,0.35)]"
          >
            <h2 className="text-xl font-semibold text-ink">Problema que resolvemos</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              A ONG enfrenta dificuldade constante para captar e manter voluntários. A plataforma organiza oportunidades e deixa claro como cada empresa e pessoa pode contribuir com continuidade.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface p-4 transition duration-300 hover:-translate-y-1">
                <p className="text-2xl font-bold text-brand">150+</p>
                <p className="text-xs text-muted">Crianças impactadas</p>
              </div>
              <div className="rounded-2xl bg-surface p-4 transition duration-300 hover:-translate-y-1">
                <p className="text-2xl font-bold text-brand">ODS 1, 4, 10</p>
                <p className="text-xs text-muted">Alinhamento social</p>
              </div>
              <div className="rounded-2xl bg-surface p-4 transition duration-300 hover:-translate-y-1">
                <p className="text-2xl font-bold text-brand">1 Plataforma</p>
                <p className="text-xs text-muted">Empresas e voluntários</p>
              </div>
            </div>
          </div>
        </section>

        <section data-animate="fade-up" className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 md:grid-cols-2 md:p-8">
          <article className="rounded-2xl bg-surface p-5">
            <h3 className="text-lg font-semibold text-ink">Para empresas</h3>
            <p className="mt-2 text-sm text-slate-700">
              Cadastre ações sociais, defina vagas e acompanhe participação dos voluntários com transparência.
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              <li>Cadastro com CNPJ e descrição do projeto</li>
              <li>Captação de voluntários por área</li>
              <li>Fortalecimento de responsabilidade social</li>
            </ul>
          </article>

          <article className="rounded-2xl bg-surface p-5">
            <h3 className="text-lg font-semibold text-ink">Para voluntários</h3>
            <p className="mt-2 text-sm text-slate-700">
              Encontre projetos disponíveis, entenda as tarefas e participe de forma simples e segura.
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              <li>Cadastro com CPF e perfil de atuação</li>
              <li>Inscrição em ações abertas da ONG</li>
              <li>Contribuição direta no impacto social</li>
            </ul>
          </article>
        </section>

        <section data-animate="fade-up" className="space-y-5">
          <h2 className="text-3xl font-bold tracking-tight text-ink">Projetos em destaque</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredProjects.map(({ title, image, alt, caption }) => (
              <article
                key={title}
                data-loop="float"
                className="group rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_24px_40px_-30px_rgba(20,83,45,0.55)]"
              >
                <div className="relative mb-4 h-36 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted">{caption}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="criterios" data-animate="fade-up" className="space-y-5">
          <h2 className="text-3xl font-bold tracking-tight text-ink">Tecnologia social aplicada</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {socialTechCriteria.map((item) => (
              <article
                key={item}
                data-loop="float"
                className="rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <h3 className="font-semibold text-ink">{item}</h3>
                <p className="mt-2 text-sm text-muted">
                  Solução desenhada para ser adotada rapidamente por organizações parceiras.
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="como-funciona"
          data-animate="fade-up"
          className="rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:shadow-[0_24px_48px_-36px_rgba(15,23,42,0.5)] md:p-8"
        >
          <h2 className="text-3xl font-bold tracking-tight text-ink">Como funciona</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-surface p-5 transition duration-300 hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-soft">Passo 1</p>
              <p className="mt-2 text-sm text-muted">Empresas cadastram projetos sociais e metas de apoio.</p>
            </div>
            <div className="rounded-2xl bg-surface p-5 transition duration-300 hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-soft">Passo 2</p>
              <p className="mt-2 text-sm text-muted">Voluntários filtram oportunidades e se inscrevem com clareza de função.</p>
            </div>
            <div className="rounded-2xl bg-surface p-5 transition duration-300 hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-soft">Passo 3</p>
              <p className="mt-2 text-sm text-muted">ONG acompanha engajamento e continuidade para ampliar impacto.</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted">
            Arquitetura preparada para autenticação segura, trilhas por perfil e expansão para painéis administrativos.
          </p>
        </section>
      </main>
    </div>
  );
}

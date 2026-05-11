"use client";

import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { legacyData } from "@/data/legacyData";
import { ProjectsScene } from "@/components/projects/ProjectsScene";
import { ProjectInteractiveCard } from "@/components/projects/ProjectInteractiveCard";
import { useRef } from "react";
import { PremiumHeader } from "@/components/PremiumHeader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectsPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".projects-heading [data-line]", {
        y: 34,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".project-card", {
        y: 42,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <main ref={rootRef} className="page-shell min-h-screen overflow-hidden">
      <PremiumHeader />
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <ProjectsScene />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/10"
          >
            Voltar para home
          </Link>

          <div className="projects-heading mt-10 max-w-4xl">
            <p data-line className="text-xs uppercase tracking-[0.3em] text-blue-300">
              Nossos Projetos Reais
            </p>
            <h1 data-line className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              Legado FEI em uma galeria 3D viva.
            </h1>
            <p data-line className="mt-6 max-w-3xl text-base text-blue-100/80 md:text-lg">
              Conteudo extraido de {legacyData.scrapedAssets.siteUrl}. Explore os carros historicos,
              sua evolucao e os marcos que construiram a identidade do FEI Legacy.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-14 md:py-20">
        <div className="projects-grid grid gap-6 md:grid-cols-2">
          {legacyData.projects.map((project) => (
            <ProjectInteractiveCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="timeline" className="mx-auto w-full max-w-6xl px-6 pb-16 md:pb-24">
        <h2 className="text-3xl font-semibold md:text-4xl">Linha do tempo do legado</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {legacyData.timeline.map((event) => (
            <article key={`${event.year}-${event.title}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-blue-300">{event.year}</p>
              <h3 className="mt-2 text-xl font-medium">{event.title}</h3>
              <p className="mt-2 text-white/75">{event.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

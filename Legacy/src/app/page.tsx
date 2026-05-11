"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "@/components/Preloader";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useDriftTransitions } from "@/hooks/useDriftTransitions";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollFactor, setScrollFactor] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  useSmoothScroll();
  useDriftTransitions(pageRef);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          setScrollFactor(self.progress);
        },
      });
    },
    { scope: pageRef },
  );

  const footerYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main ref={pageRef} className="page-shell">
      {isLoading ? <Preloader onComplete={() => setIsLoading(false)} /> : null}
      <HeroSection scrollFactor={scrollFactor} />
      <StorySection />
      <TimelineSection />
      <section className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
        <div className="rounded-3xl border border-blue-200/20 bg-gradient-to-br from-[#0a1c3d] to-[#030c1b] p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Experiencia Completa</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Projetos em pagina dedicada premium</h2>
          <p className="mt-4 max-w-3xl text-white/75">
            Cada prototipo possui uma pagina propria com narrativa historica, galeria e estrutura editorial
            imersiva.
          </p>
          <Link
            href="/projetos"
            className="mt-8 inline-flex rounded-full border border-blue-200/40 bg-blue-500/20 px-6 py-3 text-sm uppercase tracking-[0.2em] text-blue-100 transition hover:bg-blue-500/35"
          >
            Abrir pagina de projetos
          </Link>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl border-t border-white/10 px-6 py-10 text-sm text-white/60">
        FEI Legacy {footerYear} - Clean & Dynamic performance web experience.
      </footer>
    </main>
  );
}

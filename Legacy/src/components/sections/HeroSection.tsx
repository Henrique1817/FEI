"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, PerspectiveCamera } from "@react-three/drei";
import Link from "next/link";
import { legacyData } from "@/data/legacyData";
import { CarModel } from "@/components/webgl/CarModel";
import { SmokeField } from "@/components/webgl/SmokeField";

type HeroSectionProps = {
  scrollFactor: number;
};

export function HeroSection({ scrollFactor }: HeroSectionProps) {
  const mouseHintRef = useRef<HTMLDivElement>(null);

  const headline = useMemo(
    () => legacyData.brand.slogan.split(",").map((part) => part.trim()),
    [],
  );

  return (
    <section
      id="hero"
      className="drift-section relative min-h-screen overflow-hidden bg-hero-grid bg-hero-grid"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-[#00050f]" />
      <div className="absolute inset-0">
        <Canvas gl={{ antialias: true }} dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0.8, 4.4]} fov={42} />
          <ambientLight intensity={0.32} />
          <spotLight
            position={[2.5, 4, 2]}
            intensity={60}
            angle={0.35}
            penumbra={1}
            color="#8bc2ff"
          />
          <spotLight
            position={[-2.5, 2, -1]}
            intensity={40}
            angle={0.45}
            penumbra={1}
            color="#ffffff"
          />
          <SmokeField scrollFactor={scrollFactor} />
          <Suspense fallback={null}>
            <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.5}>
              <CarModel scrollFactor={scrollFactor} />
            </Float>
            <Environment preset="night" />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-24">
        <span data-stagger className="mb-4 text-sm uppercase tracking-[0.35em] text-blue-300">
          {legacyData.brand.name}
        </span>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
          {headline.map((line) => (
            <span data-stagger key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p data-stagger className="mt-6 max-w-xl text-base text-blue-100/80 md:text-lg">
          Engenharia de pista, design agressivo e historia viva em uma experiencia digital interativa.
        </p>
        <Link
          href="/projetos"
          data-stagger
          className="mt-10 w-fit rounded-full border border-blue-300/40 bg-blue-600/20 px-7 py-3 text-sm font-medium uppercase tracking-wide transition hover:-translate-y-0.5 hover:bg-blue-600/40 hover:shadow-glow"
        >
          {legacyData.brand.ctaLabel}
        </Link>
      </div>

      <div
        ref={mouseHintRef}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70 backdrop-blur"
      >
        Scroll para acelerar
      </div>
    </section>
  );
}

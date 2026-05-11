"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { MouseEventHandler } from "react";
import { LegacyProject } from "@/data/legacyData";

type ProjectInteractiveCardProps = {
  project: LegacyProject;
};

export function ProjectInteractiveCard({ project }: ProjectInteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove: MouseEventHandler<HTMLDivElement> = (event) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 10;

    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(2px)`;
  };

  const onMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="project-card group relative overflow-hidden rounded-2xl border border-blue-200/20 bg-[#07142d]/65 transition-transform duration-200"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 transition group-hover:from-blue-500/35 group-hover:to-blue-900/70" />
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.media.src}
          alt={project.media.alt}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="relative space-y-4 p-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-blue-100/80">
          <span>{project.year}</span>
          <span>{project.category}</span>
        </div>
        <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
        <p className="text-sm text-blue-100/80">{project.description}</p>
        <div className="flex gap-3 pt-2">
          <Link
            href={`/projetos/${project.slug}`}
            className="rounded-full border border-blue-200/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-blue-100 transition hover:bg-blue-500/25"
          >
            Explorar
          </Link>
          <a
            href={project.historyUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/25 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/80 transition hover:bg-white/10"
          >
            Fonte
          </a>
        </div>
      </div>
    </div>
  );
}

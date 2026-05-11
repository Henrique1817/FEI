"use client";

import Image from "next/image";
import Link from "next/link";
import { LegacyProject } from "@/data/legacyData";

type CarCardProps = {
  project: LegacyProject;
};

export function CarCard({ project }: CarCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-300 hover:border-blue-300/40">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-blue-600/0 to-blue-600/0 transition duration-300 group-hover:from-blue-600/45 group-hover:via-blue-600/20 group-hover:to-[#031434]/90" />
      <div className="relative h-56 overflow-hidden">
        <Image
          src={project.media.src}
          alt={project.media.alt}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="relative space-y-4 p-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-blue-200/80">
          <span>{project.year}</span>
          <span>{project.category}</span>
        </div>
        <h3 className="text-2xl font-semibold">{project.name}</h3>
        <p className="text-sm text-white/70">{project.description}</p>
        <ul className="grid gap-1 text-sm text-blue-100/90 opacity-0 transition group-hover:opacity-100">
          {project.specs.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
        <Link
          href={`/projetos/${project.slug}`}
          className="inline-flex items-center rounded-full border border-blue-200/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-blue-100 transition hover:bg-blue-500/25"
        >
          Ver pagina do projeto
        </Link>
      </div>
    </article>
  );
}

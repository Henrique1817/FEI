import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, legacyData } from "@/data/legacyData";
import { PremiumHeader } from "@/components/PremiumHeader";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return legacyData.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projeto nao encontrado | FEI Legacy",
    };
  }

  return {
    title: `${project.name} | FEI Legacy`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="page-shell min-h-screen">
      <PremiumHeader />
      <section className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/10"
        >
          Voltar para home
        </Link>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-start">
          <div className="relative h-[320px] overflow-hidden rounded-2xl border border-white/10 md:h-[460px]">
            <Image
              src={project.media.src}
              alt={project.media.alt}
              fill
              className="object-cover"
              priority
            />
          </div>
          <aside className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-blue-300">
              {project.category} · {project.year}
            </p>
            <h1 className="text-4xl font-semibold">{project.name}</h1>
            <p className="text-white/75">{project.description}</p>
            <ul className="space-y-2 text-sm text-blue-100/90">
              {project.specs.map((spec) => (
                <li key={spec}>- {spec}</li>
              ))}
            </ul>
            <a
              href={project.historyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-blue-200/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-blue-100 transition hover:bg-blue-500/20"
            >
              Ver pagina historica original
            </a>
          </aside>
        </div>

        <section className="mt-12 grid gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="text-2xl font-semibold">Visao do Projeto</h2>
            <p className="mt-4 text-white/75">{project.longDescription}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="text-2xl font-semibold">Destaques Tecnicos</h2>
            <ul className="mt-4 space-y-2 text-white/80">
              {project.achievements.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        </section>

        {project.sections?.length ? (
          <section className="mt-12 grid gap-6">
            {project.sections.map((section) => (
              <article key={section.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-blue-300">{section.label}</p>
                <h2 className="mt-2 text-2xl font-semibold">{section.title}</h2>
                <p className="mt-3 whitespace-pre-line text-white/75">{section.content}</p>
              </article>
            ))}
          </section>
        ) : null}

        {project.gallery?.carImages?.length ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Galeria do Carro</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {project.gallery.carImages.map((src) => (
                <div key={src} className="relative h-44 overflow-hidden rounded-2xl border border-white/10">
                  <Image src={src} alt={`${project.name} galeria`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {project.gallery?.creatorImages?.length ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Criadores e Referencias Humanas</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {project.gallery.creatorImages.map((src) => (
                <div key={src} className="relative h-44 overflow-hidden rounded-2xl border border-blue-200/20">
                  <Image src={src} alt={`Criadores ${project.name}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </main>
  );
}

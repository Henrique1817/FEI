import { legacyData } from "@/data/legacyData";
import { CarCard } from "@/components/CarCard";

export function CarsSection() {
  return (
    <section id="carros" className="drift-section mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <p data-stagger className="text-xs uppercase tracking-[0.3em] text-blue-300">
        Nossos Carros
      </p>
      <h2 data-stagger className="mt-3 text-3xl font-semibold md:text-5xl">
        Legado em constante evolucao.
      </h2>
      <p data-stagger className="mt-6 max-w-3xl text-white/70 md:text-lg">
        {legacyData.sections.find((section) => section.id === "projetos")?.content}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {legacyData.projects.map((project) => (
          <div data-stagger key={project.id}>
            <CarCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}

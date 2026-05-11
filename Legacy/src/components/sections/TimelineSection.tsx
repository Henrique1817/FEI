import { legacyData } from "@/data/legacyData";

export function TimelineSection() {
  return (
    <section id="timeline" className="drift-section mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <p data-stagger className="text-xs uppercase tracking-[0.3em] text-blue-300">
        Linha do Tempo
      </p>
      <h2 data-stagger className="mt-3 text-3xl font-semibold md:text-5xl">
        Decada de evolucao em engenharia.
      </h2>
      <div className="mt-12 space-y-6">
        {legacyData.timeline.map((item) => (
          <article
            key={`${item.year}-${item.title}`}
            data-stagger
            className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:grid-cols-[140px_1fr]"
          >
            <span className="text-2xl font-semibold text-blue-300">{item.year}</span>
            <div>
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-2 text-white/75">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

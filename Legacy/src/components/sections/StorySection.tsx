import { legacyData } from "@/data/legacyData";

export function StorySection() {
  return (
    <section id="historia" className="drift-section mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <p data-stagger className="text-xs uppercase tracking-[0.3em] text-blue-300">
        Nossa Historia
      </p>
      <h2 data-stagger className="mt-3 max-w-3xl text-3xl font-semibold md:text-5xl">
        Paixao por automobilismo transformada em legado tecnico.
      </h2>
      <p data-stagger className="mt-8 max-w-3xl text-white/75 md:text-lg">
        {legacyData.sections.find((section) => section.id === "historia")?.content}
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {["Aerodinamica", "Powertrain", "Telemetria"].map((pill) => (
          <div
            key={pill}
            data-stagger
            className="rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-5 text-sm text-white/80"
          >
            {pill}
          </div>
        ))}
      </div>
    </section>
  );
}

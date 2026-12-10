import PageHero from "./PageHero";

export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: Array<{ h: string; p: string[] }> }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={`Last updated ${new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`} />
      <section className="wrap max-w-3xl pb-24 text-white/85">
        {sections.map((s) => (
          <div key={s.h} className="border-t border-white/10 py-8">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white">{s.h}</h2>
            {s.p.map((t, i) => <p key={i} className="mt-3 leading-relaxed">{t}</p>)}
          </div>
        ))}
      </section>
    </>
  );
}

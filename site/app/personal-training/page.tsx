import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import SectionHead from "@/components/SectionHead";

export const metadata = pageMeta({ title: "Personal Training", description: `Personal training in ${business.seo.city} at ${business.name}. ${business.copy.ptIntro}`, path: "/personal-training/" });

export default function PT() {
  const b = business;
  const pt = b.programmes.find((p) => p.slug === "personal-training");
  return (
    <>
      <PageHero eyebrow="Personal Training" title="One coach. One plan. Yours." intro={b.copy.ptIntro} image={pt?.image ?? b.heroImage} imageAlt={pt?.imageAlt} />
      <section className="wrap py-16 md:py-24">
        <ol className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
          {b.copy.ptPoints.map((s, i) => (
            <li key={s.title} className="bg-ink p-8" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="font-display text-5xl text-ember">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-6 font-display text-2xl uppercase tracking-wide">{s.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-mute">Personal training packages and pricing are shared on enquiry. Individual results vary.</p>
      </section>
      <section className="border-t border-white/10 bg-coal/30 py-20 md:py-28">
        <div className="wrap grid gap-14 md:grid-cols-2">
          <div>
            <SectionHead eyebrow="Enquire" title="Start with a conversation." intro="Tell us a little about your goals and when you like to train. We'll get back to you with options." />
            <div className="mt-10"><LeadForm kind="pt" id="pt" /></div>
          </div>
          <div>
            <SectionHead eyebrow="Fitness assessment" title="Know your starting point." intro="Request an initial assessment with the team to talk through your goals and plan your first steps." />
            <div className="mt-10"><LeadForm kind="assessment" id="assessment" /></div>
          </div>
        </div>
      </section>
    </>
  );
}

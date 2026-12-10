import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ProgrammeCard from "@/components/ProgrammeCard";
import FinalCta from "@/components/FinalCta";

export const metadata = pageMeta({
  title: "Programmes",
  description: `Training programmes at ${business.name}: ${business.programmes.map((p) => p.name).join(", ")}.`,
  path: "/programmes/",
});

export default function Programmes() {
  const b = business;
  return (
    <>
      <PageHero eyebrow="Programmes" title="Train with purpose." intro="Choose a starting point. The team will help you shape it around your goals, schedule and experience." image={b.gallery[2]?.src} imageAlt={b.gallery[2]?.alt} />
      <section className="wrap pb-24 pt-6 md:pb-32">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {b.programmes.map((p, i) => <ProgrammeCard key={p.slug} p={p} index={i} />)}
        </div>
        {b.programmes.some((p) => !p.confirmed) && (
          <p className="mt-8 max-w-2xl text-sm text-mute">Programmes marked &ldquo;Ask about availability&rdquo; may vary — message the team to confirm what&apos;s currently running.</p>
        )}
      </section>
      <FinalCta />
    </>
  );
}

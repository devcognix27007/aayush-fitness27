import Image from "next/image";
import { business, verifiedTrainers } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/paths";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";

export const metadata = pageMeta({ title: "Trainers", description: `Meet the coaching team at ${business.name}, ${business.seo.city}.`, path: "/trainers/" });

export default function Trainers() {
  return (
    <>
      <PageHero eyebrow="Trainers" title="The team behind the floor." intro="Coaches who plan, teach and keep you accountable." image={business.gallery[7]?.src} imageAlt={business.gallery[7]?.alt} />
      <section className="wrap pb-24 md:pb-32">
        {verifiedTrainers.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {verifiedTrainers.map((t) => (
              <article key={t.name} className="border border-white/10 bg-coal/40" data-reveal>
                {t.image && <div className="relative aspect-[4/5]"><Image src={asset(t.image)} alt={`${t.name}, ${t.role}`} fill sizes="33vw" className="object-cover" /></div>}
                <div className="p-6"><h2 className="display text-3xl">{t.name}</h2><p className="mt-1 text-xs uppercase tracking-[0.16em] text-ember">{t.role}</p><p className="mt-4 text-sm text-mute">{t.bio}</p></div>
              </article>
            ))}
          </div>
        ) : (
          <ComingSoon
            title="Profiles being verified."
            text="Trainer profiles will appear here once each coach has reviewed and approved their details. In the meantime, the team is happy to tell you about coaching at the gym."
            consent="We only publish a trainer's name, photo and credentials with their written consent and after the details have been verified."
          />
        )}
      </section>
    </>
  );
}

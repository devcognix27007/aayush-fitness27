import { business, consentedTestimonials } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";
import RatingBadge from "@/components/RatingBadge";

export const metadata = pageMeta({ title: "Success Stories", description: `Member stories from ${business.name}, ${business.seo.city}.`, path: "/success-stories/" });

export default function Stories() {
  return (
    <>
      <PageHero eyebrow="Success Stories" title="Real members. Real effort." intro="Stories shared by members, in their own words." image={business.gallery[3]?.src} imageAlt={business.gallery[3]?.alt} />
      <section className="wrap pb-16">
        {consentedTestimonials.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {consentedTestimonials.map((t) => (
              <blockquote key={t.name} className="border border-white/10 bg-coal/40 p-8" data-reveal>
                <p className="text-xl leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 text-xs uppercase tracking-[0.16em] text-ember">{t.name}</footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <ComingSoon
            title="Member stories, coming soon."
            text="We're collecting stories and transformation journeys from members who'd like to share them. They'll appear here once approved."
            consent="Every story, photo and quote is published only with the member's written consent. Individual experiences vary and are not a promise of results."
          />
        )}
      </section>
      {business.rating && <section className="wrap pb-24 md:pb-32"><RatingBadge variant="block" /></section>}
    </>
  );
}

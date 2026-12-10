import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business, visitCta } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/paths";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import ProgrammeCard from "@/components/ProgrammeCard";

export const dynamicParams = false;
export function generateStaticParams() {
  return business.programmes.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = business.programmes.find((x) => x.slug === params.slug);
  if (!p) return {};
  return pageMeta({ title: p.name, description: `${p.short} ${business.name}, ${business.seo.city}.`, path: `/programmes/${p.slug}/` });
}

export default function ProgrammePage({ params }: { params: { slug: string } }) {
  const p = business.programmes.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const others = business.programmes.filter((x) => x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <PageHero eyebrow="Programme" title={p.name} intro={p.short} image={p.image} imageAlt={p.imageAlt} />
      <section className="wrap grid gap-14 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7" data-reveal>
          {!p.confirmed && (
            <p className="mb-8 border-l-2 border-ember pl-4 text-sm text-mute">Availability of this programme may vary. Message the team to confirm current sessions.</p>
          )}
          <p className="text-xl leading-relaxed text-white/90">{p.intro}</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="eyebrow">What it can include</h2>
              <ul className="mt-5 space-y-3">{p.includes.map((x) => <li key={x} className="flex gap-3 text-white/85"><span className="mt-2.5 h-px w-4 shrink-0 bg-ember" aria-hidden="true" />{x}</li>)}</ul>
            </div>
            <div>
              <h2 className="eyebrow">Suited to</h2>
              <ul className="mt-5 space-y-3">{p.suitedFor.map((x) => <li key={x} className="flex gap-3 text-white/85"><span className="mt-2.5 h-px w-4 shrink-0 bg-ember" aria-hidden="true" />{x}</li>)}</ul>
            </div>
          </div>
          <p className="mt-12 text-xs text-mute">Individual results vary. If you have a medical condition or injury, please consult your doctor before starting a new exercise programme.</p>
        </div>
        <div className="md:col-span-5">
          <div className="relative mb-6 aspect-[16/10] overflow-hidden bg-coal"><Image src={asset(p.image)} alt={p.imageAlt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" /></div>
          <h2 className="display mb-4 text-3xl">{visitCta}</h2>
          <LeadForm kind="enquiry" id="enquire" defaultInterest={p.name} />
        </div>
      </section>
      <section className="border-t border-white/10 py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3"><h2 className="display text-[clamp(2rem,7vw,3rem)]">More programmes</h2><Link href="/programmes/" className="link-u text-xs font-semibold uppercase tracking-[0.18em]">View all</Link></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{others.map((o, i) => <ProgrammeCard key={o.slug} p={o} index={business.programmes.indexOf(o) ?? i} />)}</div>
        </div>
      </section>
    </>
  );
}

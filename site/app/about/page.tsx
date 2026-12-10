import Image from "next/image";
import Link from "next/link";
import { business, visitCta } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/paths";
import PageHero from "@/components/PageHero";
import RatingBadge from "@/components/RatingBadge";
import FinalCta from "@/components/FinalCta";

export const metadata = pageMeta({ title: "About", description: `About ${business.name} — ${business.copy.aboutLead}`, path: "/about/" });

export default function About() {
  const b = business;
  return (
    <>
      <PageHero eyebrow="About" title={`About ${b.shortName}.`} intro={b.copy.aboutLead} image={b.gallery[1]?.src} imageAlt={b.gallery[1]?.alt} />
      <section className="wrap grid gap-14 py-20 md:grid-cols-12 md:py-28">
        <div className="space-y-6 text-lg leading-relaxed text-white/85 md:col-span-6" data-reveal>
          {b.copy.aboutBody.map((p, i) => <p key={i}>{p}</p>)}
          <div className="flex flex-wrap gap-3 pt-4">
            <Link href="/contact/#visit" className="btn-primary">{visitCta}</Link>
            <Link href="/programmes/" className="btn-ghost">Our Programmes</Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-coal md:col-span-5 md:col-start-8" data-reveal>
          <Image src={asset(b.gallery[4]?.src ?? b.heroImage)} alt={b.gallery[4]?.alt ?? ""} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
          {b.gallery[4]?.representative && <span className="absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.16em] text-white/60">Representative image</span>}
        </div>
      </section>
      <section className="border-y border-white/10 bg-coal/40 py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {b.copy.values.map((v, i) => (
            <div key={v.title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="font-display text-ember">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="display mt-4 text-4xl">{v.title}</h2>
              <p className="mt-3 text-mute">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      {b.rating && <section className="wrap py-20 md:py-28"><RatingBadge variant="block" /></section>}
      <FinalCta />
    </>
  );
}

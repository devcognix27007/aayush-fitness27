import Image from "next/image";
import Link from "next/link";
import { business, visitCta } from "@/content/business";
import { asset } from "@/lib/paths";
import ProgrammeCard from "@/components/ProgrammeCard";
import RatingBadge from "@/components/RatingBadge";
import SectionHead from "@/components/SectionHead";
import MapBlock from "@/components/MapBlock";
import FinalCta from "@/components/FinalCta";
import { IconArrow } from "@/components/Icons";

export default function Home() {
  const b = business;
  const feature = b.gallery.slice(1, 4);
  return (
    <>
      {/* HERO */}
      <section className="grain hero-min relative -mt-[68px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={asset(b.heroImage)} alt={b.heroImageAlt} fill priority sizes="100vw" className="hero-img object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
        </div>
        <div className="wrap relative min-w-0 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-32 sm:pt-40 md:pb-20">
          <p className="eyebrow hero-rise max-w-full">{b.copy.heroEyebrow}</p>
          <h1 className="display hero-rise mt-6 max-w-[min(100%,14ch)] text-[clamp(2.5rem,9vw+0.75rem,10.5rem)]" style={{ ["--d" as string]: "100ms" }}>
            {b.copy.heroHeadline}
          </h1>
          <div className="mt-8 grid min-w-0 gap-8 md:grid-cols-12 md:items-end [&>*]:min-w-0">
            <p className="hero-rise max-w-xl text-[clamp(1rem,0.9rem+0.5vw,1.125rem)] leading-relaxed text-white/80 md:col-span-6" style={{ ["--d" as string]: "220ms" }}>{b.copy.heroSub}</p>
            <div className="hero-rise flex flex-col gap-3 sm:flex-row sm:flex-wrap md:col-span-6 md:justify-end" style={{ ["--d" as string]: "320ms" }}>
              <Link href="/contact/#join" className="btn-primary">{b.copy.ctaJoin} <IconArrow /></Link>
              <Link href="/contact/#visit" className="btn-ghost">{visitCta}</Link>
            </div>
          </div>
          <div className="hero-rise mt-12 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-white/10 pt-6" style={{ ["--d" as string]: "420ms" }}>
            <RatingBadge />
            <span className="min-w-0 text-sm text-mute">{b.address.locality}, {b.address.city}</span>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="wrap py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12 [&>*]:min-w-0">
          <div className="md:col-span-7" data-reveal>
            <p className="eyebrow">{b.shortName}</p>
            <p className="display mt-6 text-[clamp(2.25rem,9vw,5.6rem)]">
              {b.tagline.split(". ").map((part, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? "block text-ember" : "block"}>{part.replace(/\.$/, "")}.</span>
              ))}
            </p>
          </div>
          <div className="md:col-span-5 md:pt-14" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <p className="text-lg leading-relaxed text-white/85">{b.copy.aboutLead}</p>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {b.copy.values.map((v, i) => (
                <li key={v.title} className="flex gap-6 py-5">
                  <span className="font-display text-sm text-ember">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="font-display text-xl uppercase tracking-wide">{v.title}</h3><p className="mt-1 text-sm text-mute">{v.text}</p></div>
                </li>
              ))}
            </ul>
            <Link href="/about/" className="link-u mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">Our story <IconArrow /></Link>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="border-t border-white/10 bg-coal/40 py-24 md:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHead eyebrow="Programmes" title="Train with purpose." intro="Structured training for every goal — from your first session to your strongest lift." />
            <Link href="/programmes/" className="btn-ghost shrink-0" data-reveal>All Programmes</Link>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {b.programmes.map((p, i) => <ProgrammeCard key={p.slug} p={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* PERSONAL TRAINING SPLIT */}
      <section className="relative overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[clamp(280px,70vw,420px)] md:min-h-[640px]">
            <Image src={asset(b.programmes.find((p) => p.slug === "personal-training")?.image ?? b.heroImage)} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent md:bg-gradient-to-r md:from-transparent md:to-ink/40" />
          </div>
          <div className="flex items-center bg-ink">
            <div className="min-w-0 px-5 py-16 sm:px-8 sm:py-20 md:px-14 lg:px-20" data-reveal>
              <p className="eyebrow">Personal Training</p>
              <h2 className="display mt-6 text-[clamp(2.25rem,8vw,4.8rem)]">One coach.<br />One plan.<br /><span className="text-ember">Yours.</span></h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">{b.copy.ptIntro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/personal-training/" className="btn-primary">Explore Personal Training</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RATING (verified number only) */}
      {b.rating && (
        <section className="wrap py-24 md:py-32">
          <RatingBadge variant="block" />
        </section>
      )}

      {/* GALLERY TEASER */}
      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHead eyebrow="Inside the gym" title="The floor." />
            <Link href="/gallery/" className="btn-ghost shrink-0" data-reveal>View Gallery</Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-[3fr_2fr]">
            {feature.map((g, i) => (
              <figure key={g.src} className={`relative overflow-hidden bg-coal ${i === 0 ? "aspect-[4/5] sm:row-span-2 sm:aspect-auto sm:min-h-[22rem]" : "aspect-[16/10]"}`} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <Image src={asset(g.src)} alt={g.alt} fill sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] hover:scale-105" />
                {g.representative && <figcaption className="absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.16em] text-white/60">Representative image</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="wrap pb-24 md:pb-32">
        <div className="mb-12"><SectionHead eyebrow="Visit" title={`Find us in ${b.address.locality}.`} /></div>
        <div data-reveal><MapBlock /></div>
      </section>

      <FinalCta />
    </>
  );
}

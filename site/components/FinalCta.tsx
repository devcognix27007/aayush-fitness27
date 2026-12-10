import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/business";
import { asset } from "@/lib/paths";
import { waLink } from "@/lib/contact";

export default function FinalCta() {
  const b = business;
  const img = b.gallery.find((g) => g.src !== b.heroImage)?.src ?? b.heroImage;
  return (
    <section className="grain relative overflow-hidden border-t border-white/10">
      <Image src={asset(img)} alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />
      <div className="wrap relative py-28 text-center md:py-40" data-reveal>
        <p className="eyebrow justify-center">{b.shortName}</p>
        <h2 className="display mx-auto mt-6 max-w-5xl text-[clamp(3rem,9vw,8rem)]">{b.copy.finalHeadline}</h2>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact/#join" className="btn-primary">{b.copy.finalPrimary}</Link>
          <a href={waLink(`Hi ${b.shortName}, I'd like to talk to your team.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost">{b.copy.finalSecondary}</a>
        </div>
      </div>
    </section>
  );
}

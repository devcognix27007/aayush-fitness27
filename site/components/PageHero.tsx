import Image from "next/image";
import { asset } from "@/lib/paths";

export default function PageHero({ eyebrow, title, intro, image, imageAlt }: { eyebrow: string; title: string; intro?: string; image?: string; imageAlt?: string }) {
  return (
    <section className="grain relative -mt-[68px] overflow-hidden pt-[68px]">
      {image && (
        <div className="absolute inset-0">
          <Image src={asset(image)} alt={imageAlt || ""} fill priority sizes="100vw" className="hero-img object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />
        </div>
      )}
      <div className="wrap relative pb-16 pt-24 md:pb-24 md:pt-36">
        <p className="eyebrow hero-rise">{eyebrow}</p>
        <h1 className="display hero-rise mt-6 max-w-5xl text-[clamp(3rem,9vw,7.5rem)]" style={{ ["--d" as string]: "80ms" }}>{title}</h1>
        {intro && <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-mute" style={{ ["--d" as string]: "160ms" }}>{intro}</p>}
      </div>
    </section>
  );
}

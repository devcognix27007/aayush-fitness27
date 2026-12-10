import Image from "next/image";
import Link from "next/link";
import type { Programme } from "@/content/types";
import { asset } from "@/lib/paths";
import { IconArrow } from "./Icons";

export default function ProgrammeCard({ p, index }: { p: Programme; index: number }) {
  return (
    <Link
      href={`/programmes/${p.slug}/`}
      className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-coal"
      data-reveal
      style={{ ["--d" as string]: `${(index % 4) * 80}ms` }}
    >
      <Image src={asset(p.image)} alt={p.imageAlt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-60 transition-[transform,opacity] duration-[900ms] ease-out group-hover:scale-105 group-hover:opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <span className="absolute left-5 top-5 font-display text-sm tracking-[0.2em] text-white/50">{String(index + 1).padStart(2, "0")}</span>
      {!p.confirmed && (
        <span className="absolute right-5 top-5 border border-white/20 bg-ink/60 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-mute">Ask about availability</span>
      )}
      <div className="relative min-w-0 p-5 sm:p-6">
        <h3 className="display text-[clamp(1.75rem,7vw,2.25rem)]">{p.name}</h3>
        <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-visible:max-h-32 group-focus-visible:opacity-100 max-md:max-h-32 max-md:opacity-100">{p.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
          Explore <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ember transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
    </Link>
  );
}

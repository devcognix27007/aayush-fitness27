import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/paths";
import PageHero from "@/components/PageHero";

export const metadata = pageMeta({ title: "Journal", description: `Training tips and guides for beginners from ${business.name}.`, path: "/blog/" });

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Journal" title="Train smarter." intro="Simple, practical guides for getting started and staying consistent." />
      <section className="wrap pb-24 md:pb-32">
        <ul className="grid gap-10 md:grid-cols-3">
          {business.blog.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <Link href={`/blog/${p.slug}/`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-coal">
                  <Image src={asset(p.image)} alt={p.imageAlt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                  {p.draft && <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-ember">Draft · pending review</span>}
                </div>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-mute">{fmt(p.date)} · {p.readMins} min read</p>
                <h2 className="mt-3 font-display text-3xl uppercase leading-none transition-colors group-hover:text-ember">{p.title}</h2>
                <p className="mt-3 text-mute">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

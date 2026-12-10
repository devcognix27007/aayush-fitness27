import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { absUrl, asset } from "@/lib/paths";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() {
  return business.blog.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = business.blog.find((x) => x.slug === params.slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}/`, image: p.image });
}

export default function Post({ params }: { params: { slug: string } }) {
  const p = business.blog.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <article>
      <header className="wrap max-w-4xl pb-10 pt-16 md:pt-24">
        <Link href="/blog/" className="eyebrow hover:text-white">Journal</Link>
        {p.draft && <p className="mt-6 inline-block border border-ember/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-ember">Draft — pending owner review</p>}
        <h1 className="display mt-6 text-[clamp(2.25rem,8vw,5.5rem)]">{p.title}</h1>
        <p className="mt-6 text-sm uppercase tracking-[0.16em] text-mute">{new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {p.readMins} min read</p>
      </header>
      <div className="wrap max-w-5xl"><div className="relative aspect-[16/8] overflow-hidden bg-coal"><Image src={asset(p.image)} alt={p.imageAlt} fill priority sizes="100vw" className="object-cover" /></div></div>
      <div className="wrap max-w-3xl py-14 text-lg leading-relaxed text-white/85">
        {p.body.map((blk, i) =>
          "h2" in blk ? <h2 key={i} className="display mb-4 mt-12 text-4xl text-white">{blk.h2}</h2>
          : "ul" in blk ? <ul key={i} className="my-6 space-y-3">{blk.ul.map((li) => <li key={li} className="flex gap-3"><span className="mt-3.5 h-px w-4 shrink-0 bg-ember" aria-hidden="true" />{li}</li>)}</ul>
          : <p key={i} className="my-5">{blk.p}</p>,
        )}
        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-mute">This article is general information, not medical advice. Please consult a qualified professional for advice specific to you.</p>
        <Link href="/contact/#visit" className="btn-primary mt-10">Talk to Our Team</Link>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, datePublished: p.date, image: absUrl("/").replace(/\/$/, "") + p.image, publisher: { "@type": "Organization", name: business.name }, mainEntityOfPage: absUrl(`/blog/${p.slug}/`) }} />
    </article>
  );
}

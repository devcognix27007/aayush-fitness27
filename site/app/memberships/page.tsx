import Link from "next/link";
import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/contact";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";

export const metadata = pageMeta({ title: "Memberships", description: `Membership options at ${business.name}: ${business.memberships.map((m) => m.name).join(", ")}. Enquire for current pricing.`, path: "/memberships/" });

export default function Memberships() {
  const b = business;
  return (
    <>
      <PageHero eyebrow="Memberships" title="Commit to yourself." intro={b.membershipNote} image={b.gallery[6]?.src} imageAlt={b.gallery[6]?.alt} />
      <section className="wrap pb-20 pt-4 md:pb-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {b.memberships.map((m, i) => (
            <article key={m.name} className={`group relative flex flex-col border p-7 transition-colors duration-500 ${m.highlight ? "border-ember bg-coal" : "border-white/10 bg-coal/40 hover:border-white/30"}`} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              {m.highlight && <span className="absolute -top-3 left-7 bg-ember px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">Popular choice</span>}
              <h2 className="display text-3xl">{m.name}</h2>
              <p className="mt-3 flex-1 text-sm text-mute">{m.blurb}</p>
              <p className="mt-8 font-display text-xl uppercase tracking-wide text-white">{m.price ?? "Enquire for current pricing"}</p>
              <a href={waLink(`Hi ${b.shortName}, please share current pricing for the ${m.name} membership.`)} target="_blank" rel="noopener noreferrer" className={`${m.highlight ? "btn-primary" : "btn-ghost"} mt-6 w-full`}>Enquire</a>
            </article>
          ))}
        </div>
      </section>
      <section id="join" className="scroll-mt-24 border-t border-white/10 bg-coal/30 py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5" data-reveal>
            <p className="eyebrow">Join</p>
            <h2 className="display mt-5 text-[clamp(2.5rem,6vw,4.5rem)]">Request membership details.</h2>
            <p className="mt-5 text-mute">Share your details and preferred plan, and the team will send current options.</p>
            <Link href="/contact/#visit" className="link-u mt-6 inline-block text-sm text-white">Prefer to see the gym first?</Link>
          </div>
          <div className="md:col-span-7"><LeadForm kind="join" /></div>
        </div>
      </section>
    </>
  );
}

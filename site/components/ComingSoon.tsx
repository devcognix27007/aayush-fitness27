import Link from "next/link";
import { business } from "@/content/business";
import { waLink } from "@/lib/contact";

export default function ComingSoon({ title, text, consent }: { title: string; text: string; consent: string }) {
  return (
    <div className="relative overflow-hidden border border-white/10 bg-coal/50 p-8 md:p-14" data-reveal>
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow">Coming soon</p>
          <h2 className="display mt-5 text-[clamp(2.25rem,8vw,4rem)]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">{text}</p>
        </div>
        <div className="md:col-span-5">
          <p className="border-l-2 border-ember pl-4 text-sm leading-relaxed text-mute">{consent}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(`Hi ${business.shortName}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="btn-primary">Ask the Team</a>
            <Link href="/contact/" className="btn-ghost">Contact</Link>
          </div>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] border border-dashed border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent" />
        ))}
      </div>
    </div>
  );
}

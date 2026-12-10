import { business } from "@/content/business";
import Counter from "./Counter";
import { IconStar } from "./Icons";

/** Hidden entirely when the profile has no verified rating. */
export default function RatingBadge({ variant = "inline" }: { variant?: "inline" | "block" }) {
  const r = business.rating;
  if (!r) return null;
  if (variant === "inline") {
    return (
      <a href={r.url} target="_blank" rel="noopener noreferrer" className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mute hover:text-white">
        <span className="flex text-ember" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <IconStar key={i} className="h-3.5 w-3.5" />)}</span>
        <span><span className="font-semibold text-white">{r.value.toFixed(1)}</span> on {r.source} · {r.count}{r.countPlus ? "+" : ""} reviews</span>
      </a>
    );
  }
  return (
    <div className="grid gap-10 border-y border-white/10 py-14 md:grid-cols-12 md:items-end [&>*]:min-w-0" data-reveal>
      <div className="md:col-span-5">
        <p className="eyebrow">Rated by members on {r.source}</p>
        <p className="display mt-4 text-[clamp(4.5rem,18vw,12rem)] text-white">
          <Counter value={r.value} decimals={1} />
        </p>
      </div>
      <div className="md:col-span-7 md:pb-6">
        <div className="flex text-ember" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <IconStar key={i} className="h-6 w-6" />)}</div>
        <p className="mt-4 font-display text-[clamp(1.6rem,6vw,2.25rem)] uppercase">
          From <Counter value={r.count} />{r.countPlus ? "+" : ""} {r.source} reviews
        </p>
        <p className="mt-3 text-sm text-mute">As of {r.asOf}. Ratings can change over time.</p>
        <a href={r.url} target="_blank" rel="noopener noreferrer" className="link-u mt-6 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-white">Read the reviews on {r.source} Maps</a>
      </div>
    </div>
  );
}

import { business } from "@/content/business";

/** Text wordmark built from business.logoText — no gym-specific artwork. */
export default function Logo({ className = "" }: { className?: string }) {
  const [a, b] = business.logoText;
  return (
    <span className={`inline-flex items-baseline gap-1.5 font-display text-[22px] uppercase leading-none tracking-[0.04em] ${className}`}>
      <span className="text-white">{a}</span>
      <span className="text-ember">{b}</span>
      <span className="sr-only"> — {business.name}</span>
    </span>
  );
}

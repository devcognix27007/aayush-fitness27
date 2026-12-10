export default function SectionHead({ eyebrow, title, intro, align = "left" }: { eyebrow: string; title: string; intro?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-reveal>
      <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="display mt-5 text-[clamp(2.25rem,8vw,5rem)]">{title}</h2>
      {intro && <p className="mt-5 text-[clamp(1rem,0.9rem+0.5vw,1.125rem)] leading-relaxed text-mute">{intro}</p>}
    </div>
  );
}

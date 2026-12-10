import { business } from "@/content/business";

export default function DemoBanner() {
  if (!business.demo) return null;
  return (
    <div className="relative z-[60] border-b border-white/10 bg-coal text-center text-[11px] font-medium tracking-[0.12em] text-mute">
      <p className="wrap py-2">
        Demo website prepared for <span className="text-white">{business.name}</span> by{" "}
        <span className="text-ember">{business.agency.name}</span>
      </p>
    </div>
  );
}

import { business } from "@/content/business";
import { fmtTime, fullAddress, mapsDirections, mapsEmbed } from "@/lib/contact";

export default function MapBlock() {
  return (
    <div className="grid gap-0 border border-white/10 md:grid-cols-5">
      <div className="p-8 md:col-span-2 md:p-10">
        <p className="eyebrow">Find us</p>
        <address className="mt-5 text-lg not-italic leading-relaxed text-white">{fullAddress()}</address>
        {business.address.note && <p className="mt-2 text-xs text-mute">{business.address.note}</p>}
        <ul className="mt-8 space-y-2 text-sm text-mute">
          {business.hours.map((h) => (
            <li key={h.label} className="flex justify-between gap-6 border-b border-white/10 pb-2"><span>{h.label}</span><span className="text-white">{h.closed ? "Closed" : `${fmtTime(h.opens)} – ${fmtTime(h.closes)}`}</span></li>
          ))}
        </ul>
        {business.hoursNote && <p className="mt-3 text-xs text-mute">{business.hoursNote}</p>}
        <a href={mapsDirections()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Get Directions</a>
      </div>
      <div className="relative min-h-[340px] bg-coal md:col-span-3">
        <iframe
          title={`Map showing ${business.name}`}
          src={mapsEmbed()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale invert-[.92] hue-rotate-180"
        />
      </div>
    </div>
  );
}

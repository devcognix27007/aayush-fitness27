import Link from "next/link";
import Logo from "./Logo";
import { business } from "@/content/business";
import { fmtTime, fullAddress, mailLink, mapsDirections, telLink, waLink } from "@/lib/contact";
import { IconFacebook, IconInstagram } from "./Icons";

export default function Footer() {
  const b = business;
  return (
    <footer className="border-t border-white/10 bg-ink pb-[calc(7rem+env(safe-area-inset-bottom))] pt-16 sm:pt-20 md:pb-10">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo className="text-[30px]" />
            <p className="mt-5 max-w-sm font-display text-2xl uppercase leading-tight text-white/90">{b.tagline}</p>
            <div className="mt-8 flex gap-3">
              {b.socials.instagram && (
                <a href={b.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-mute transition-colors hover:border-ember hover:text-ember">
                  <IconInstagram />
                </a>
              )}
              {b.socials.facebook && (
                <a href={b.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-mute transition-colors hover:border-ember hover:text-ember">
                  <IconFacebook />
                </a>
              )}
            </div>
          </div>
          <div className="lg:col-span-3">
            <h2 className="eyebrow">Visit</h2>
            <address className="mt-5 text-sm not-italic leading-relaxed text-mute">
              {fullAddress()}
            </address>
            <a href={mapsDirections()} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-sm text-white">Get directions</a>
            <h2 className="eyebrow mt-8">Hours</h2>
            <ul className="mt-4 space-y-1 text-sm text-mute">
              {b.hours.map((h) => (
                <li key={h.label} className="flex flex-wrap justify-between gap-x-6"><span>{h.label}</span><span className="text-white/90">{h.closed ? "Closed" : `${fmtTime(h.opens)} – ${fmtTime(h.closes)}`}</span></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="eyebrow">Contact</h2>
            <ul className="mt-5 space-y-2 text-sm">
              <li><a className="link-u text-white" href={telLink()}>{b.phone.display}</a></li>
              <li><a className="link-u text-white" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              {b.email ? <li><a className="link-u break-all text-white" href={mailLink()}>{b.email}</a></li> : <li className="text-mute">Email: to be confirmed</li>}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-3 text-sm text-mute">
              {[["/programmes/", "Programmes"], ["/memberships/", "Memberships"], ["/personal-training/", "Personal Training"], ["/gallery/", "Gallery"], ["/blog/", "Journal"], ["/contact/", "Contact"]].map(([h, l]) => (
                <li key={h}><Link className="inline-flex min-h-[40px] items-center hover:text-white" href={h}>{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-mute sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {b.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms/" className="hover:text-white">Terms</Link>
            <span aria-label={`Website developed by ${b.agency.name}`} className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-coal px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
              Website by {b.agency.name}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

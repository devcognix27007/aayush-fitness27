"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { business } from "@/content/business";
import { IconClose } from "./Icons";

const NAV = [
  { href: "/about/", label: "About" },
  { href: "/programmes/", label: "Programmes" },
  { href: "/personal-training/", label: "Personal Training" },
  { href: "/memberships/", label: "Memberships" },
  { href: "/trainers/", label: "Trainers" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/success-stories/", label: "Stories" },
  { href: "/blog/", label: "Journal" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(68);
  const barRef = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    // The drawer sits right under the bar (which may sit under the demo banner) and fills the rest of the screen.
    const place = () => setMenuTop(Math.max(0, Math.round(barRef.current?.getBoundingClientRect().bottom ?? 68)));
    place();
    window.addEventListener("resize", place);
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);
    return () => { window.removeEventListener("resize", place); mq.removeEventListener("change", onMq); };
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const active = (h: string) => path === h || path?.startsWith(h);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        open ? "border-b border-white/10 bg-ink" : scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:bg-ember focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div ref={barRef} className="wrap flex h-[68px] min-[1600px]:max-w-[100rem] items-center justify-between gap-4">
        <Link href="/" aria-label={`${business.name} — home`} onClick={close} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden min-w-0 flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-[clamp(0.9rem,1.5vw,1.75rem)]">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={`link-u whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.12em] transition-colors 2xl:tracking-[0.16em] ${active(n.href) ? "text-white" : "text-mute hover:text-white"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/contact/#join" onClick={close} className="btn-primary hidden min-h-[44px] px-5 sm:inline-flex xl:hidden min-[1600px]:inline-flex">
            {business.copy.ctaJoin}
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex h-12 w-12 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <IconClose />
            ) : (
              <span className="flex w-6 flex-col gap-[6px]" aria-hidden="true">
                <span className="h-px w-full bg-white" />
                <span className="h-px w-4 self-end bg-white" />
              </span>
            )}
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-[55] overflow-y-auto overscroll-contain border-t border-white/10 bg-ink xl:hidden"
        style={{ top: menuTop }}
      >
        <nav aria-label="Mobile" className="wrap pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined} className="flex min-h-[56px] items-center justify-between gap-4 py-3 font-display text-[clamp(1.6rem,7vw,1.875rem)] uppercase tracking-wide text-white hover:text-ember aria-[current=page]:text-ember">
                  {n.label}
                  <span className="text-xs text-mute" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact/#join" onClick={close} className="btn-primary mt-8 w-full sm:hidden">{business.copy.ctaJoin}</Link>
        </nav>
      </div>
    </header>
  );
}

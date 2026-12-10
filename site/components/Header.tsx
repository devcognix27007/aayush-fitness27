"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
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
        scrolled || open ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:bg-ember focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${business.name} — home`} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={`link-u text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${active(n.href) ? "text-white" : "text-mute hover:text-white"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact/#join" className="btn-primary hidden min-h-[42px] px-5 sm:inline-flex">
            {business.copy.ctaJoin}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center xl:hidden"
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
      <div id="mobile-menu" hidden={!open} className="xl:hidden">
        <nav aria-label="Mobile" className="wrap h-[calc(100dvh-68px)] overflow-y-auto pb-28 pt-6">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex items-center justify-between py-4 font-display text-3xl uppercase tracking-wide text-white hover:text-ember">
                  {n.label}
                  <span className="text-xs text-mute">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

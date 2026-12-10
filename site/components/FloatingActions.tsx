import Link from "next/link";
import { business, visitCta } from "@/content/business";
import { waLink } from "@/lib/contact";
import { IconWhatsApp } from "./Icons";

export default function FloatingActions() {
  return (
    <>
      <a
        href={waLink(`Hi ${business.shortName}, I'd like to know more about joining.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,.8)] transition-transform duration-300 hover:scale-105 md:bottom-[max(1.5rem,env(safe-area-inset-bottom))] md:right-[max(1.5rem,env(safe-area-inset-right))]"
      >
        <IconWhatsApp className="h-6 w-6 md:h-7 md:w-7" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-[max(0.75rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <Link href="/contact/#visit" className="btn-ghost min-h-[48px] px-2 text-[11px] tracking-[0.08em] min-[380px]:tracking-[0.14em]">{visitCta}</Link>
          <Link href="/contact/#join" className="btn-primary min-h-[48px] px-2 text-[11px] tracking-[0.08em] min-[380px]:tracking-[0.14em]">Join Now</Link>
        </div>
      </div>
    </>
  );
}

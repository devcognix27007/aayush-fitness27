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
        className="fixed bottom-[88px] right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,.8)] transition-transform duration-300 hover:scale-105 md:bottom-6 md:right-6"
      >
        <IconWhatsApp className="h-7 w-7" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 p-3 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <Link href="/contact/#visit" className="btn-ghost min-h-[46px] px-3 text-[11px]">{visitCta}</Link>
          <Link href="/contact/#join" className="btn-primary min-h-[46px] px-3 text-[11px]">Join Now</Link>
        </div>
      </div>
    </>
  );
}

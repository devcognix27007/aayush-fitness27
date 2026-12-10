"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/content/types";
import { asset } from "@/lib/paths";
import { IconClose } from "./Icons";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setIdx(null); lastFocus.current?.focus(); }, []);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (idx === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [idx, close, go]);

  const cur = idx === null ? null : images[idx];
  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {images.map((im, i) => (
          <li key={im.src + i} className="break-inside-avoid" data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
            <button
              type="button"
              onClick={(e) => { lastFocus.current = e.currentTarget; setIdx(i); }}
              className="group relative block w-full overflow-hidden bg-coal"
              aria-label={`Open image: ${im.alt}`}
            >
              <Image src={asset(im.src)} alt={im.alt} width={1408} height={im.tall ? 1600 : 768} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className={`w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] ${im.tall ? "aspect-[4/5]" : "aspect-[16/10]"}`} />
              <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 bg-gradient-to-t from-ink/90 to-transparent p-4 text-left">
                <span className="font-display text-xl uppercase tracking-wide">{im.caption}</span>
                {im.representative && <span className="text-[10px] uppercase tracking-[0.16em] text-mute">Representative image</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.alt} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm" onClick={close}>
          <figure className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={asset(cur.src)} alt={cur.alt} width={1408} height={768} sizes="100vw" className="max-h-[80vh] max-h-[80dvh] w-full object-contain" />
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-mute">
              <span><span className="font-display text-lg uppercase text-white">{cur.caption}</span>{cur.representative && " · Representative image"}</span>
              <span>{(idx ?? 0) + 1} / {images.length}</span>
            </figcaption>
          </figure>
          <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center text-white hover:text-ember"><IconClose /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous image" className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl text-white hover:text-ember sm:inline-flex">‹</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next image" className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl text-white hover:text-ember sm:inline-flex">›</button>
        </div>
      )}
    </>
  );
}

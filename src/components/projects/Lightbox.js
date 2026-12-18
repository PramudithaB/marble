"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

/** Accessible image grid + lightbox for original photographs. */
const layouts = {
  default: () => "aspect-[4/3]",
  square: () => "aspect-square",
  mosaic: (i) => (i % 5 === 0 ? "col-span-2 aspect-[2/1] lg:col-span-2" : "aspect-[4/3]"),
};

export default function Lightbox({ images, className = "grid grid-cols-2 gap-4 lg:grid-cols-4", layout = "default" }) {
  const itemClassName = layouts[layout] ?? layouts.default;
  const [open, setOpen] = useState(-1);
  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback((d) => setOpen((i) => (i + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = images[open];

  return (
    <>
      <ul className={className}>
        {images.map((img, i) => (
          <li key={img.src} className={`relative overflow-hidden ${itemClassName(i)}`}>
            <button type="button" onClick={() => setOpen(i)} className="group absolute inset-0 block" aria-label={`Enlarge: ${img.alt}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
              <Expand className="absolute right-4 bottom-4 size-5 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              {img.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-10 text-left text-sm text-ivory">{img.caption}</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-xs uppercase tracking-[0.2em] text-ivory/70">
              {current.caption ?? current.alt} · {open + 1}/{images.length}
            </p>
            <button type="button" onClick={close} aria-label="Close" className="absolute top-5 right-5 inline-flex size-12 items-center justify-center border border-ivory/25 text-ivory hover:border-gold hover:text-gold">
              <X className="size-5" />
            </button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous image" className="absolute top-1/2 left-4 inline-flex size-12 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-ink/50 text-ivory hover:border-gold hover:text-gold">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next image" className="absolute top-1/2 right-4 inline-flex size-12 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-ink/50 text-ivory hover:border-gold hover:text-gold">
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

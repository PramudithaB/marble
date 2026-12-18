"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { heroSlides } from "@/data/services";
import { company, contact } from "@/data/company";
import useCanRender3D from "@/hooks/useCanRender3D";
import Magnetic from "@/components/ui/Magnetic";

const MarbleScene = dynamic(() => import("@/components/three/MarbleScene"), { ssr: false });

const SLIDE_MS = 6000;

function StaticSlab() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="relative h-[62%] w-[46%] rotate-[-4deg] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]">
        <div className="marble-ivory absolute inset-0" />
        <div className="absolute inset-y-[3%] right-[-3%] w-[3px] bg-gold" />
      </div>
    </div>
  );
}

export default function HomeHero() {
  const reduce = useReducedMotion();
  const can3D = useCanRender3D();
  const [index, setIndex] = useState(0);
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [reduce]);

  const slide = heroSlides[index];

  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink" aria-label="Introduction">
      {/* Original slide photography, cross-faded */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className={`object-cover ${reduce ? "" : "animate-[kenburns_7s_linear_forwards]"}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden="true" />

      {/* 3D marble composition (desktop / capable devices only) */}
      <div className="pointer-events-none absolute top-24 bottom-12 right-0 hidden w-[52%] md:block">
        {can3D ? <MarbleScene /> : <StaticSlab />}
      </div>

      <motion.div style={{ y: yText, opacity: fade }} className="container-luxe relative pt-32 pb-28">
        <div className="max-w-2xl lg:max-w-[46%]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
            <span className="eyebrow text-gold">{company.legalName} · Since {company.founded}</span>
          </motion.div>

          <h1 className="font-display text-[3.4rem] leading-[0.95] text-ivory sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]">
            {["Better Floor", "Better Future"].map((line, i) => (
              <span key={line}>{i === 1 ? " " : ""}
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "text-gold-gradient italic" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
              </span>
            ))}
          </h1>

          {/* Rotating original slide titles */}
          <div className="mt-8 h-7 overflow-hidden" aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={slide.title}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs font-semibold tracking-[0.2em] sm:text-sm sm:tracking-[0.3em] text-ivory/90"
              >
                {slide.title}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg"
          >
            {company.intro.paragraphs[0]}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link
                href="/quotation/"
                className="group inline-flex items-center gap-3 bg-gold px-8 py-4.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-gold-light"
              >
                Request A Quote
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Magnetic>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-3 border border-ivory/25 px-8 py-4.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold"
            >
              <Phone className="size-4" aria-hidden="true" /> {contact.phone}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-0 right-0">
        <div className="container-luxe flex items-end justify-between">
          <div className="flex items-center gap-3" role="tablist" aria-label="Hero slides">
            {heroSlides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={s.title}
                onClick={() => setIndex(i)}
                className="group relative h-8 w-10 sm:w-14"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-ivory/25" />
                <span
                  className={`absolute left-0 top-1/2 h-px bg-gold ${i === index && !reduce ? "animate-[grow_6s_linear_forwards]" : ""}`}
                  style={{ width: i === index ? (reduce ? "100%" : undefined) : "0%" }}
                />
              </button>
            ))}
            <span className="ml-3 font-display text-lg text-ivory/60 tabular-nums">
              {String(index + 1).padStart(2, "0")} <span className="text-ivory/30">/ {String(heroSlides.length).padStart(2, "0")}</span>
            </span>
          </div>
          <div className="hidden items-center gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/50 md:flex" aria-hidden="true">
            Scroll
            <span className="relative h-12 w-px overflow-hidden bg-ivory/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-gold" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

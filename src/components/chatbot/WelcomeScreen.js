"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const WELCOME = [
  "Hello! Welcome to Marble Doctor.",
  "I'm your AI assistant. I can help you learn about our marble cleaning, polishing, restoration, granite, terrazzo, and wooden flooring services.",
  "What would you like to know today?",
];

export default function WelcomeScreen({ children }) {
  const reduce = useReducedMotion();
  const item = (i) => (reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.15 + i * 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] } });
  return (
    <div>
      <motion.div {...item(0)} className="flex items-center gap-3">
        <div className="relative flex size-12 items-center justify-center rounded-2xl border border-gold/40 bg-gradient-to-br from-ink-3 to-ink">
          <Image src="/images/logo/marble-doctor-icon.png" alt="" width={48} height={48} className="size-8 object-contain" />
          {!reduce && <motion.span className="absolute inset-0 rounded-2xl border border-gold/60" animate={{ scale: [1, 1.25], opacity: [0.6, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }} aria-hidden="true" />}
        </div>
        <div>
          <p className="eyebrow text-[0.6rem] text-gold">AI Assistant</p>
          <p className="font-display text-xl text-ivory">Marble Doctor</p>
        </div>
      </motion.div>
      <motion.div {...item(1)} className="mt-4 rounded-2xl rounded-tl-md border border-line bg-ink-3/70 px-4 py-3.5 text-[0.875rem] leading-relaxed text-ivory/90">
        <p className="font-semibold text-ivory">{WELCOME[0]}</p>
        <p className="mt-2">{WELCOME[1]}</p>
        <p className="mt-2">{WELCOME[2]}</p>
        <p className="mt-2 text-[0.78rem] text-ivory/50">ඔබට සිංහලෙන් හෝ Singlish වලින් ද ප්‍රශ්න අහන්න පුළුවන්.</p>
      </motion.div>
      <motion.div {...item(2)} className="mt-6">
        {children}
      </motion.div>
    </div>
  );
}

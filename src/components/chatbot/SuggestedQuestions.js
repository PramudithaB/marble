"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function SuggestedQuestions({ category, onAsk, disabled }) {
  const reduce = useReducedMotion();
  return (
    <div id="md-topic-panel" role="tabpanel" aria-labelledby={`md-topic-${category.id}`} className="mt-3">
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={category.id}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
          className="space-y-1.5"
        >
          {category.questions.map((q, i) => (
            <motion.li key={q} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduce ? 0 : i * 0.04 }}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onAsk(q)}
                className="group flex w-full items-center gap-3 rounded-xl border border-line/80 bg-ink/40 px-3.5 py-2.5 text-left text-[0.83rem] text-ivory/85 transition-all duration-300 hover:-translate-y-px hover:border-gold/50 hover:bg-gold/8 hover:text-ivory disabled:pointer-events-none disabled:opacity-40"
              >
                <span className="flex-1">{q}</span>
                <ArrowUpRight className="size-3.5 shrink-0 text-gold/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden="true" />
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}

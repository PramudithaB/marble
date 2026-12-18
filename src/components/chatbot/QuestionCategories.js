"use client";

import { motion } from "motion/react";

export default function QuestionCategories({ categories, active, onChange }) {
  return (
    <div role="tablist" aria-label="Question topics" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((c) => {
        const selected = c.id === active;
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`md-topic-${c.id}`}
            aria-selected={selected}
            aria-controls="md-topic-panel"
            onClick={() => onChange(c.id)}
            className={`relative shrink-0 rounded-full border px-3.5 py-1.5 text-[0.72rem] font-medium whitespace-nowrap transition-colors ${
              selected ? "border-gold text-ink" : "border-line text-ivory/70 hover:border-gold/50 hover:text-ivory"
            }`}
          >
            {selected && <motion.span layoutId="md-topic-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{c.label}</span>
          </button>
        );
      })}
    </div>
  );
}

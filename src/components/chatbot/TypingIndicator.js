"use client";

import { motion, useReducedMotion } from "motion/react";

export default function TypingIndicator() {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-1.5 py-1" role="status" aria-label="The assistant is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-gold"
          animate={reduce ? { opacity: 0.8 } : { y: [0, -4, 0], opacity: [0.35, 1, 0.35] }}
          transition={reduce ? undefined : { duration: 1, repeat: Infinity, delay: i * 0.16, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

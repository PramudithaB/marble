"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion, animate } from "motion/react";

const fmt = (n, suffix) => `${Math.round(n).toLocaleString("en-US")}${suffix}`;

/**
 * Animated count-up. The server HTML carries the real figure (for crawlers and no-JS);
 * on the client the number resets to 0 and counts up when it scrolls into view.
 * Writes to the DOM directly to avoid re-rendering on every frame.
 */
export default function Counter({ value, suffix = "" }) {
  const wrap = useRef(null);
  const text = useRef(null);
  const inView = useInView(wrap, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (reduce || started.current || inView) return;
    text.current.textContent = fmt(0, suffix);
  }, [reduce, inView, suffix]);

  useEffect(() => {
    if (!inView || reduce || started.current) return;
    started.current = true;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (text.current) text.current.textContent = fmt(v, suffix);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix]);

  return (
    <span ref={wrap} aria-label={fmt(value, suffix)}>
      <span ref={text} aria-hidden="true">
        {fmt(value, suffix)}
      </span>
    </span>
  );
}

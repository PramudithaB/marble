"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

/**
 * Interactive comparison slider. Before image on the left, after on the right.
 * Pointer (mouse / touch / pen) drag, click-to-jump and full keyboard support.
 */
export default function BeforeAfterSlider({ pair, priority = false, sizes = "(min-width: 1024px) 80vw, 100vw" }) {
  const box = useRef(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  function onPointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    update(e.clientX);
  }
  function onPointerMove(e) {
    if (dragging) update(e.clientX);
  }
  function onPointerUp() {
    setDragging(false);
  }
  function onKeyDown(e) {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  }

  return (
    <figure className="select-none">
      <div
        ref={box}
        className={`relative w-full touch-pan-y overflow-hidden bg-ink-2 ${dragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
        style={{ aspectRatio: `${pair.width} / ${pair.height}` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* After (base layer, right side) */}
        <Image src={pair.after.src} alt={pair.after.alt} fill sizes={sizes} priority={priority} className="pointer-events-none object-cover" draggable={false} />
        {/* Before (clipped, left side) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before.src} alt={pair.before.alt} fill sizes={sizes} priority={priority} className="pointer-events-none object-cover" draggable={false} />
        </div>

        <span className={`pointer-events-none absolute top-5 left-5 bg-ink/75 px-3.5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ivory backdrop-blur transition-opacity duration-300 ${pos < 12 ? "opacity-0" : "opacity-100"}`}>
          Before
        </span>
        <span className={`pointer-events-none absolute top-5 right-5 bg-gold px-3.5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ink transition-opacity duration-300 ${pos > 88 ? "opacity-0" : "opacity-100"}`}>
          After
        </span>

        {/* Divider + handle */}
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-ivory shadow-[0_0_20px_rgba(0,0,0,0.5)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={`Compare before and after: ${pair.title}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% before image shown`}
            onKeyDown={onKeyDown}
            className={`pointer-events-auto absolute top-1/2 left-0 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/80 bg-ink/70 text-ivory backdrop-blur-md transition-transform duration-300 ${dragging ? "scale-110" : "hover:scale-105"}`}
          >
            <MoveHorizontal className="size-5" aria-hidden="true" />
          </div>
        </div>
      </div>
      {pair.title && (
        <figcaption className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-current/60">
          <span>{pair.title}</span>
          <span className="hidden sm:inline">Drag to compare</span>
        </figcaption>
      )}
    </figure>
  );
}

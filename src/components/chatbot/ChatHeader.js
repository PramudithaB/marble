"use client";

import Image from "next/image";
import { Minus, RotateCcw, X } from "lucide-react";

function IconButton({ label, onClick, children, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex size-8 items-center justify-center rounded-full text-ivory/60 transition-colors hover:bg-ivory/8 hover:text-gold-light disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

export default function ChatHeader({ onNew, onMinimize, onClose, canReset }) {
  return (
    <div className="relative flex items-center gap-2.5 border-b border-line bg-gradient-to-b from-ink-3/80 to-ink-2 py-3 pr-2 pl-3.5">
      <div className="relative shrink-0">
        <div className="flex size-10 items-center justify-center overflow-hidden rounded-full border border-gold/40 bg-ink">
          <Image src="/images/logo/marble-doctor-icon.png" alt="" width={40} height={40} className="size-7 object-contain" />
        </div>
        <span className="absolute right-0 bottom-0 flex size-3" title="Online">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5fbf87] opacity-50 motion-reduce:hidden" />
          <span className="relative size-3 rounded-full border-2 border-ink-2 bg-[#5fbf87]" />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h2 id="md-chat-title" className="truncate font-display text-[1.06rem] leading-tight text-ivory">
          Marble Doctor AI Assistant
        </h2>
        <p className="truncate text-[0.68rem] text-ivory/55">
          <span className="sr-only">Online. </span>Your Flooring &amp; Restoration Assistant
        </p>
      </div>
      <div className="flex shrink-0 items-center">
        <IconButton label="New conversation" onClick={onNew} disabled={!canReset}>
          <RotateCcw className="size-4" aria-hidden="true" />
        </IconButton>
        <IconButton label="Minimise chat" onClick={onMinimize}>
          <Minus className="size-4.5" aria-hidden="true" />
        </IconButton>
        <IconButton label="Close chat and clear conversation" onClick={onClose}>
          <X className="size-4.5" aria-hidden="true" />
        </IconButton>
      </div>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircle, X } from "lucide-react";

export default function ChatButton({ open, unread, onClick, onIntent }) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerEnter={onIntent}
      onFocus={onIntent}
      aria-label={open ? "Minimise chat" : "Chat with the Marble Doctor AI assistant"}
      aria-expanded={open}
      aria-controls="md-chat-window"
      initial={reduce ? false : { scale: 0, opacity: 0 }}
      animate={reduce ? undefined : { scale: 1, opacity: 1, y: open ? 0 : [0, -5, 0] }}
      transition={reduce ? undefined : { scale: { type: "spring", stiffness: 260, damping: 20, delay: 1.2 }, opacity: { delay: 1.2 }, y: { duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 2 } }}
      whileHover={reduce ? undefined : { scale: 1.07 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      className={`group fixed right-4 bottom-4 z-[70] size-15 items-center justify-center rounded-full border border-gold-light/40 bg-gradient-to-br from-gold-light via-gold to-[#9c7c45] text-ink shadow-[0_14px_40px_-10px_rgba(197,164,109,0.65)] outline-offset-4 sm:right-6 sm:bottom-6 sm:size-16 ${open ? "hidden sm:flex" : "flex"}`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-gold/50 transition-transform duration-700 group-hover:scale-125 group-hover:opacity-0" aria-hidden="true" />
      <motion.span key={open ? "x" : "msg"} initial={reduce ? false : { rotate: -70, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3 }} className="flex">
        {open ? <X className="size-6" strokeWidth={1.8} aria-hidden="true" /> : <MessageCircle className="size-6.5" strokeWidth={1.8} aria-hidden="true" />}
      </motion.span>
      {unread && !open && (
        <span className="absolute top-0.5 right-0.5 flex size-3.5" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-ivory opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-3.5 rounded-full border-2 border-ink bg-ivory" />
        </span>
      )}
    </motion.button>
  );
}

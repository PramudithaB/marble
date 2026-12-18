"use client";

import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, ClipboardList, RotateCw } from "lucide-react";
import formatMessage from "./formatMessage";
import TypingIndicator from "./TypingIndicator";

const time = (ts) => new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export default function MessageBubble({ message, onRetry, onOpenForm, onNavigate, disabled }) {
  const reduce = useReducedMotion();
  const { role, content, status, error, createdAt, offerForm, stopped } = message;

  if (role === "notice") {
    return (
      <motion.div initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto flex max-w-[90%] items-start gap-2 rounded-xl border border-[#5fbf87]/40 bg-[#5fbf87]/10 px-3.5 py-2.5 text-[0.8rem] text-ivory/90">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#7fd3a1]" aria-hidden="true" />
        <p>{content}</p>
      </motion.div>
    );
  }

  const mine = role === "user";
  const streamingEmpty = status === "streaming" && !content;
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${mine ? "items-end" : "items-start"}`}
    >
      {!(status === "error" && !content) && (
      <div
        className={`max-w-[86%] text-[0.875rem] leading-relaxed break-words ${
          mine
            ? "rounded-2xl rounded-br-md bg-gradient-to-br from-gold to-[#a9874f] px-4 py-2.5 text-ink"
            : "rounded-2xl rounded-bl-md border border-line bg-ink-3/70 px-4 py-3 text-ivory/90"
        }`}
      >
        <span className="sr-only">{mine ? "You said:" : "Assistant:"}</span>
        {streamingEmpty ? <TypingIndicator /> : mine ? <p className="whitespace-pre-wrap">{content}</p> : formatMessage(content, onNavigate)}
        {status === "streaming" && content && <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-gold align-middle motion-reduce:animate-none" aria-hidden="true" />}
      </div>
      )}

      {status === "error" && (
        <div className="mt-2 flex max-w-[86%] items-start gap-2 text-[0.75rem] text-[#e8a49c]" role="alert">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span className="flex-1">{error}</span>
          <button type="button" onClick={onRetry} disabled={disabled} className="inline-flex shrink-0 items-center gap-1 font-semibold text-gold-light hover:text-gold disabled:opacity-40">
            <RotateCw className="size-3" aria-hidden="true" /> Retry
          </button>
        </div>
      )}

      {offerForm && status === "done" && (
        <button
          type="button"
          onClick={onOpenForm}
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold bg-gold/10 px-4 py-2 text-[0.75rem] font-semibold text-gold-light transition-colors hover:bg-gold hover:text-ink"
        >
          <ClipboardList className="size-3.5" aria-hidden="true" /> Share my details with the team
        </button>
      )}

      {status !== "streaming" && (
        <span className="mt-1 px-1 text-[0.65rem] text-ivory/35">
          {mine ? "You" : "AI Assistant"} · <time dateTime={new Date(createdAt).toISOString()}>{time(createdAt)}</time>
          {stopped && " · stopped"}
        </span>
      )}
    </motion.div>
  );
}

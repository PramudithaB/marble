"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import MessageBubble from "./MessageBubble";

export default function ChatMessages({ messages, busy, onRetry, onOpenForm, onNavigate, children }) {
  const end = useRef(null);
  const reduce = useReducedMotion();
  const last = messages.at(-1);

  // Keep the newest message in view as it streams in.
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: reduce || last?.status === "streaming" ? "auto" : "smooth", block: "end" });
  }, [messages.length, last?.content, last?.status, reduce]);

  return (
    <div className="space-y-4" role="log" aria-live="polite" aria-relevant="additions" aria-busy={busy}>
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} disabled={busy} onRetry={() => onRetry(m.id)} onOpenForm={onOpenForm} onNavigate={onNavigate} />
      ))}
      {children}
      <div ref={end} />
    </div>
  );
}

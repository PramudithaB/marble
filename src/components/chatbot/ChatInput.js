"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Lightbulb, Square } from "lucide-react";

export default function ChatInput({ onSend, onStop, busy, maxChars, autoFocus, onToggleSuggestions, suggestionsOpen, showSuggestionsToggle }) {
  const [value, setValue] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    if (autoFocus && window.matchMedia("(pointer: fine)").matches) ref.current?.focus();
  }, [autoFocus]);

  // Auto-grow up to ~5 lines.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
  }, [value]);

  const submit = (e) => {
    e?.preventDefault();
    if (busy) return;
    if (onSend(value)) setValue("");
  };

  const near = value.length > maxChars * 0.8;
  return (
    <form onSubmit={submit} className="border-t border-line bg-ink-2 px-3 pt-3" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      <div className="group relative flex items-end gap-2 rounded-2xl border border-line bg-ink/60 p-1.5 pl-2 transition-all duration-300 focus-within:border-gold/70 focus-within:shadow-[0_0_0_3px_rgba(197,164,109,0.15)]">
        {showSuggestionsToggle && (
          <button
            type="button"
            onClick={onToggleSuggestions}
            aria-label={suggestionsOpen ? "Hide suggested questions" : "Show suggested questions"}
            aria-pressed={suggestionsOpen}
            title="Suggested questions"
            className={`mb-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${suggestionsOpen ? "bg-gold/15 text-gold" : "text-ivory/45 hover:text-gold-light"}`}
          >
            <Lightbulb className="size-4.5" aria-hidden="true" />
          </button>
        )}
        <label htmlFor="md-chat-input" className="sr-only">
          Type your question
        </label>
        <textarea
          id="md-chat-input"
          ref={ref}
          rows={1}
          value={value}
          maxLength={maxChars}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
          }}
          placeholder="Ask about marble, granite, terrazzo, wood…"
          className="max-h-33 min-h-10 flex-1 resize-none bg-transparent py-2.5 text-[16px] leading-snug text-ivory placeholder:text-ivory/35 focus:outline-none sm:text-[0.9rem]"
        />
        {busy ? (
          <button type="button" onClick={onStop} aria-label="Stop generating" className="mb-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-gold/50 text-gold transition-colors hover:bg-gold/10">
            <Square className="size-3.5 fill-current" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!value.trim()}
            aria-label="Send message"
            className="mb-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-gold text-ink transition-all hover:bg-gold-light disabled:bg-ivory/10 disabled:text-ivory/30"
          >
            <ArrowUp className="size-4.5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="mt-1.5 flex justify-between gap-3 px-1 text-[0.62rem] text-ivory/35">
        <span>AI answers can be wrong — the Marble Doctor team confirms prices and details.</span>
        {near && <span className={value.length >= maxChars ? "text-[#e8a49c]" : ""}>{value.length}/{maxChars}</span>}
      </div>
    </form>
  );
}

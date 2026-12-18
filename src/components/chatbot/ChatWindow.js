"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { questionCategories } from "@/data/chatbot/suggested-questions";
import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import QuestionCategories from "./QuestionCategories";
import SuggestedQuestions from "./SuggestedQuestions";
import QuickActions from "./QuickActions";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import LeadCaptureForm from "./LeadCaptureForm";

export default function ChatWindow({ session, onMinimize, onClose }) {
  const reduce = useReducedMotion();
  const { messages, busy, send, retry, stop, reset, addNotice, maxChars } = session;
  const [topic, setTopic] = useState(questionCategories[0].id);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const panel = useRef(null);
  const started = messages.length > 0;
  const category = questionCategories.find((c) => c.id === topic);

  // Escape minimises; lock page scroll behind the full-screen mobile chat.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (formOpen) setFormOpen(false);
      else onMinimize();
    };
    window.addEventListener("keydown", onKey);
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    const prev = document.body.style.overflow;
    if (mobile) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [formOpen, onMinimize]);

  const ask = (q) => {
    setShowSuggestions(false);
    send(q);
  };
  const onNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) onMinimize();
  };
  const suggestions = (
    <>
      <QuestionCategories categories={questionCategories} active={topic} onChange={setTopic} />
      <SuggestedQuestions category={category} onAsk={ask} disabled={busy} />
    </>
  );

  return (
    <motion.section
      id="md-chat-window"
      ref={panel}
      role="dialog"
      aria-modal="false"
      aria-labelledby="md-chat-title"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "bottom right" }}
      className="fixed inset-0 z-[80] flex flex-col overflow-clip bg-ink-2 pt-[env(safe-area-inset-top)] text-ivory sm:inset-auto sm:right-6 sm:bottom-26 sm:h-[620px] sm:max-h-[calc(100dvh-8rem)] sm:w-[400px] sm:rounded-3xl sm:border sm:border-line sm:pt-0 sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
    >
      <ChatHeader
        canReset={started && !formOpen}
        onNew={() => {
          reset();
          setShowSuggestions(false);
        }}
        onMinimize={onMinimize}
        onClose={onClose}
      />

      <div className="relative flex min-h-0 flex-1 flex-col overflow-clip">
        <div className="marble-dark min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-5">
          {started ? (
            <ChatMessages messages={messages} busy={busy} onRetry={retry} onOpenForm={() => setFormOpen(true)} onNavigate={onNavigate} />
          ) : (
            <WelcomeScreen>
              <p className="eyebrow mb-3 text-[0.6rem] text-ivory/50">Popular questions</p>
              {suggestions}
              <p className="eyebrow mt-6 mb-3 text-[0.6rem] text-ivory/50">Quick actions</p>
              <QuickActions onQuote={() => setFormOpen(true)} onNavigate={onNavigate} />
            </WelcomeScreen>
          )}
        </div>

        <AnimatePresence>
          {started && showSuggestions && (
            <motion.div
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-ink-2"
            >
              <div className="max-h-[42vh] overflow-y-auto px-4 pt-3 pb-3 sm:max-h-64">
                {suggestions}
                <div className="mt-3">
                  <QuickActions compact onQuote={() => setFormOpen(true)} onNavigate={onNavigate} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <ChatInput
          onSend={send}
          onStop={stop}
          busy={busy}
          maxChars={maxChars}
          autoFocus
          showSuggestionsToggle={started}
          suggestionsOpen={showSuggestions}
          onToggleSuggestions={() => setShowSuggestions((s) => !s)}
        />

        <AnimatePresence>
          {formOpen && (
            <LeadCaptureForm
              onCancel={() => setFormOpen(false)}
              onSubmitted={(data) => {
                setFormOpen(false);
                addNotice(`${data.message} Reference: ${data.reference}.`);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "motion/react";
import ChatButton from "./ChatButton";
import useChatSession from "./useChatSession";

// The window (and its suggestions, forms and formatter) loads on first intent, not with every page.
const loadWindow = () => import("./ChatWindow");
const ChatWindow = dynamic(loadWindow, { ssr: false });

const SEEN_KEY = "md-chat-seen";

/** Floating AI assistant, mounted once in the root layout so it is on every page and keeps its state across navigation. */
export default function ChatWidget() {
  const session = useChatSession();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from sessionStorage after mount
      if (!sessionStorage.getItem(SEEN_KEY)) setUnread(true);
    } catch {}
  }, []);

  const show = useCallback(() => {
    setOpen(true);
    setUnread(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }, []);
  const minimize = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => document.querySelector("[aria-controls='md-chat-window']")?.focus());
  }, []);
  const close = useCallback(() => {
    session.reset();
    minimize();
  }, [session, minimize]);

  return (
    <>
      <ChatButton open={open} unread={unread} onClick={() => (open ? minimize() : show())} onIntent={loadWindow} />
      <AnimatePresence>{open && <ChatWindow key="window" session={session} onMinimize={minimize} onClose={close} />}</AnimatePresence>
    </>
  );
}

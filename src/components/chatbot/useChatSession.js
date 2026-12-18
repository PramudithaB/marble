"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "md-chat-v1";
const LEAD_TOKEN = "[[OFFER_ENQUIRY_FORM]]";
const STREAM_ERROR = /\n?\[\[STREAM_ERROR:([a-z_]+)\]\]\s*$/;
const MAX_USER_CHARS = 1000;

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

/** Strip the lead-form token (and a half-streamed "[[" tail) from visible text. */
function visible(raw) {
  let text = raw.split(LEAD_TOKEN).join("");
  const tail = text.lastIndexOf("[[");
  if (tail !== -1 && !text.slice(tail).includes("]]")) text = text.slice(0, tail);
  return text.replace(STREAM_ERROR, "").trimEnd();
}

const NETWORK_MESSAGE = "Couldn't connect. Please check your internet connection and try again.";

/**
 * Session-based conversation state. The active conversation lives in sessionStorage (this tab only)
 * and is sent with each request; nothing about the conversation is stored on the server.
 * Lead-form details are never written to storage.
 */
export default function useChatSession() {
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const controller = useRef(null);
  const hydrated = useRef(false);
  const listRef = useRef([]); // always the latest list, readable synchronously in handlers

  const commit = useCallback((fn) => {
    listRef.current = fn(listRef.current);
    setMessages(listRef.current);
  }, []);

  // Restore this tab's conversation once on mount (browser storage is only available on the client).
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length) {
        listRef.current = saved.map((m) => (m.status === "streaming" ? { ...m, status: "error", error: "This reply was interrupted." } : m));
        setMessages(listRef.current);
      }
    } catch {}
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {}
  }, [messages]);

  useEffect(() => () => controller.current?.abort(), []);

  const update = useCallback((id, patch) => commit((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m))), [commit]);

  const request = useCallback(async (history) => {
    const assistantId = uid();
    commit((list) => [...list, { id: assistantId, role: "assistant", content: "", createdAt: Date.now(), status: "streaming" }]);
    setBusy(true);
    const ctrl = new AbortController();
    controller.current = ctrl;

    let raw = "";
    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        update(assistantId, { status: "error", error: data.error || "Something went wrong. Please try again." });
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        raw += decoder.decode(value, { stream: true });
        update(assistantId, { content: visible(raw) });
      }
      const failed = raw.match(STREAM_ERROR);
      const content = visible(raw);
      if (failed) {
        update(assistantId, { content, status: "error", error: content ? "The reply was cut off. You can retry." : "Something went wrong. Please try again." });
      } else {
        update(assistantId, { content, status: "done", offerForm: raw.includes(LEAD_TOKEN), createdAt: Date.now() });
      }
    } catch (err) {
      if (err.name === "AbortError") {
        const content = visible(raw);
        if (content) update(assistantId, { content, status: "done", stopped: true });
        else commit((list) => list.filter((m) => m.id !== assistantId));
      } else {
        update(assistantId, { content: visible(raw), status: "error", error: NETWORK_MESSAGE });
      }
    } finally {
      if (controller.current === ctrl) controller.current = null;
      setBusy(false);
    }
  }, [commit, update]);

  const historyFor = (list) => list.filter((m) => (m.role === "user" || m.role === "assistant") && m.status !== "error" && m.content);

  const send = useCallback(
    (text) => {
      const content = text.trim().slice(0, MAX_USER_CHARS);
      if (!content || controller.current) return false;
      const userMsg = { id: uid(), role: "user", content, createdAt: Date.now(), status: "done" };
      commit((list) => [...list, userMsg]);
      request(historyFor(listRef.current));
      return true;
    },
    [commit, request],
  );

  const retry = useCallback(
    (assistantId) => {
      if (controller.current) return;
      commit((list) => list.filter((m) => m.id !== assistantId));
      const history = historyFor(listRef.current);
      if (history.at(-1)?.role === "user") request(history);
    },
    [commit, request],
  );

  const stop = useCallback(() => controller.current?.abort(), []);

  const addNotice = useCallback((content) => {
    commit((list) => [...list, { id: uid(), role: "notice", content, createdAt: Date.now(), status: "done" }]);
  }, [commit]);

  const reset = useCallback(() => {
    controller.current?.abort();
    commit(() => []);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, [commit]);

  return { messages, busy, send, retry, stop, reset, addNotice, maxChars: MAX_USER_CHARS };
}

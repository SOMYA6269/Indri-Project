"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Message = { role: "user" | "assistant"; text: string };

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
};

const QUICK_PROMPTS = [
  "Indri–Trini",
  "The process",
  "The distillery",
  "Awards",
  "Tasting notes",
  "Visitor centre",
  "Find a store",
];

export function AIAssistant() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  const scrollToBottom = useCallback(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    scrollToBottom();
    const t = requestAnimationFrame(scrollToBottom);
    return () => cancelAnimationFrame(t);
  }, [messages, typing, open, scrollToBottom]);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      root.classList.add("chat-open");
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250);
      return () => {
        clearTimeout(t);
        root.classList.remove("chat-open");
      };
    }
    root.classList.remove("chat-open");
  }, [open]);

  const resetChat = useCallback(() => {
    setMessages([]);
    setInput("");
    setError(null);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || typing) return;

      setError(null);
      setInput("");
      const userMsg: Message = { role: "user", text: trimmed };
      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setTyping(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages.slice(-10).map((m) => ({
              role: m.role,
              content: m.text,
            })),
          }),
        });

        const data = (await res.json()) as {
          reply?: string;
          error?: string;
        };

        if (data.reply) {
          setMessages((m) => [...m, { role: "assistant", text: data.reply! }]);
        } else {
          setError(data.error || "Unable to respond. Please try again.");
        }
      } catch {
        setError("Connection interrupted. Please try again.");
      } finally {
        setTyping(false);
      }
    },
    [messages, typing]
  );

  const panel = (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Indri Concierge"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed z-[100] flex w-[calc(100vw-1rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-2xl
              left-1/2 top-1/2 max-h-[min(85dvh,550px)] -translate-x-1/2 -translate-y-1/2
              xs:max-w-[420px]
              sm:max-h-[min(80dvh,600px)]
              md:left-auto md:right-6 md:top-auto md:bottom-20 md:translate-x-0 md:translate-y-0 md:max-w-[420px]"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    Indri Concierge
                  </p>
                </div>
                <p className="truncate text-xs text-white/45 sm:text-sm">
                  {getGreeting()}. How may I assist you?
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetChat}
                  className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/45 hover:text-gold"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </header>

            <div
              ref={listRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 sm:px-5 sm:py-4"
            >
              <div className="space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={`${msg.role}-${i}`}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <p
                      className={`max-w-[92%] break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed sm:max-w-[88%] sm:px-4 sm:py-3 sm:text-sm ${
                        msg.role === "user"
                          ? "bg-gold/20 text-gold-light"
                          : "bg-white/5 text-white/80"
                      }`}
                    >
                      {msg.text}
                    </p>
                  </div>
                ))}
                {typing && (
                  <div className="flex items-center gap-2 text-xs text-white/35" aria-live="polite">
                    <span className="inline-flex h-2 w-2 rounded-full bg-white/30" />
                    <span>Composing a response…</span>
                  </div>
                )}
                {error && (
                  <p className="text-xs text-amber-400/90">{error}</p>
                )}
                <div ref={bottomRef} className="h-px" aria-hidden />
              </div>
            </div>

            <div className="shrink-0 border-t border-white/10 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={typing}
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] uppercase tracking-wider text-white/45 transition hover:border-gold/30 hover:text-gold sm:text-[10px]"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="flex min-w-0 gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="Ask Indri Concierge…"
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-gold/40"
                  disabled={typing}
                />
                <button
                  type="button"
                  onClick={() => sendMessage(input)}
                  disabled={typing || !input.trim()}
                  className="shrink-0 rounded-xl bg-gold px-3 py-2.5 text-[10px] font-medium uppercase tracking-wider text-ink disabled:opacity-40"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <motion.button
        type="button"
        aria-label={open ? "Close concierge" : "Open Indri Concierge"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="fixed z-[85] flex h-12 max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-full border border-gold/40 bg-ink/95 px-3 text-gold shadow-lg backdrop-blur-xl bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] sm:h-14 sm:px-4 md:bottom-8 md:right-8"
        whileTap={{ scale: 0.97 }}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/20 text-[9px] font-bold sm:h-8 sm:w-8 sm:text-[10px]">
          AI
        </span>
        <span className="truncate text-[9px] uppercase tracking-[0.15em] sm:text-[10px] sm:tracking-[0.2em]">
          Concierge
        </span>
      </motion.button>
      {mounted && createPortal(panel, document.body)}
    </>
  );
}

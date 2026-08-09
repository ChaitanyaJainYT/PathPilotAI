"use client";

import { useState } from "react";
import { playSfx } from "../lib/sfx";

type Msg = { id: number; role: "ai" | "user"; text: string; time: string };

const REPLIES = [
  "Done — I found 12 flights matching your criteria for Tokyo. The quickest is a 14h 20m direct flight on ANA. Would you like to see premium economy options?",
  "No problem, sticking to economy. I'll sort by arrival time so you land before 3 PM local.",
  "Got it — showing you the cheapest nonstop, $985 with one stop. Want me to hold it?",
];

export default function ChatPanel() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [, force] = useState(0);

  function send() {
    const text = draft.trim();
    if (!text || typing) return;
    playSfx("send");
    const userMsg: Msg = {
      id: Date.now(),
      role: "user",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      }),
    };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setTyping(true);
    // Simulated AI latency — will be replaced by the real backend later
    setTimeout(() => {
      const reply: Msg = {
        id: Date.now() + 1,
        role: "ai",
        text: REPLIES[messages.length % REPLIES.length],
        time: new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }),
      };
      setMessages((m) => [...m, reply]);
      setTyping(false);
      force((n) => n + 1);
      playSfx("receive");
    }, 1200);
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 custom-scrollbar">
        {messages.map((m) => (
          <div key={m.id} className="flex flex-col gap-1 max-w-[85%]">
            <div
              className={`${
                m.role === "ai"
                  ? "glass-panel rounded-2xl rounded-tl-sm border-l-2 border-l-primary-fixed-dim animate-slide-in-left items-start"
                  : "bg-secondary-container/20 border border-secondary-container/30 rounded-2xl rounded-tr-sm animate-slide-in-right self-end items-end"
              } p-4`}
            >
              <p className="font-ai-monospaced text-ai-monospaced text-on-surface">
                {m.text}
              </p>
            </div>
            <span
              className={`text-[10px] text-on-surface-variant font-label-caps ${
                m.role === "ai" ? "ml-2" : "mr-2 self-end"
              }`}
            >
              {m.time}
            </span>
          </div>
        ))}
        {typing && (
          <div className="flex items-start max-w-[85%] animate-fade-up">
            <div className="glass-panel p-4 rounded-2xl rounded-tl-sm border-l-2 border-l-primary-fixed-dim flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 bg-primary-fixed-dim rounded-full animate-bounce"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="w-1.5 h-1.5 bg-primary-fixed-dim rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              />
              <span
                className="w-1.5 h-1.5 bg-primary-fixed-dim rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/5 bg-background/80 backdrop-blur-md">
        <div className="relative glass-panel rounded-xl overflow-hidden focus-within:border-primary-fixed-dim/50 transition-all">
          <textarea
            className="w-full bg-transparent border-none text-on-surface font-body-sm text-body-sm p-4 pr-24 resize-none outline-none placeholder:text-on-surface-variant/50 custom-scrollbar"
            placeholder="Ask PathPilotAI to refine your trip..."
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
          />
          <div className="absolute right-2 bottom-2 flex items-center gap-2">
            <button
              className="p-2 text-on-surface-variant hover:text-primary-fixed-dim transition-colors rounded-full hover:bg-white/5"
              onClick={() => playSfx("click")}
            >
              <span className="material-symbols-outlined text-[20px]">
                attach_file
              </span>
            </button>
            <button
              className="p-2 bg-primary-fixed-dim text-[#050505] rounded-full hover:brightness-110 transition-all flex items-center justify-center shadow-[0_0_15px_rgba(0,219,233,0.3)] active:scale-90"
              onClick={send}
            >
              <span className="material-symbols-outlined text-[18px]">
                send
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
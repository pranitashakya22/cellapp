import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Mic, MessageCircle, ArrowUpRight, Send, X, Square, Menu } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { chatWithCellApp } from "@/lib/chat.functions";
import { cn } from "@/lib/utils";

type Mode = "idle" | "voice" | "menu" | "chat";

type Msg = { role: "user" | "assistant"; content: string };

const MENU_ITEMS: { keyword: string; to: string; hint: string }[] = [
  { keyword: "Features", to: "/features", hint: "What CellApp does" },
  { keyword: "Pricing", to: "/pricing", hint: "Simple, honest plans" },
  { keyword: "About", to: "/about", hint: "The team & story" },
  { keyword: "Download", to: "/download", hint: "Get the app" },
  { keyword: "Contact", to: "/contact", hint: "Say hi" },
  { keyword: "Blog", to: "/blog", hint: "Notes from us" },
];

export function CellAppHero() {
  const [mode, setMode] = useState<Mode>("idle");
  const [chatMessages, setChatMessages] = useState<Msg[]>([]);
  const [voiceMessages, setVoiceMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const chat = useServerFn(chatWithCellApp);
  const navigate = useNavigate();

  const messages = mode === "voice" ? voiceMessages : chatMessages;
  const setMessages = mode === "voice" ? setVoiceMessages : setChatMessages;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, interim]);

  async function sendMessage(text: string, target: "chat" | "voice") {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    const setTarget = target === "voice" ? setVoiceMessages : setChatMessages;
    const current = target === "voice" ? voiceMessages : chatMessages;
    const next: Msg[] = [...current, { role: "user", content: trimmed }];
    setTarget(next);
    setInput("");
    setPending(true);
    try {
      const res = await chat({ data: { messages: next } });
      setTarget([...next, { role: "assistant", content: res.reply }]);
    } catch (e) {
      setTarget([
        ...next,
        { role: "assistant", content: "Sorry — I couldn't reach the network. Try again in a moment." },
      ]);
    } finally {
      setPending(false);
    }
  }

  function startVoice() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setMode("voice");
      setVoiceMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Your browser doesn't support voice input. Try Chrome, or use chat instead.",
        },
      ]);
      return;
    }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = "";
    rec.onresult = (e: any) => {
      let interimText = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalText += t;
        else interimText += t;
      }
      setInterim(interimText);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => {
      setListening(false);
      setInterim("");
      if (finalText.trim()) void sendMessage(finalText, "voice");
    };
    recognitionRef.current = rec;
    setListening(true);
    setMode("voice");
    rec.start();
  }

  function stopVoice() {
    recognitionRef.current?.stop();
  }

  function openMode(next: Mode) {
    if (next === "voice") {
      startVoice();
      return;
    }
    setMode(next);
  }

  function closePanel() {
    stopVoice();
    setMode("idle");
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />

      {/* Navbar */}
      <header className="relative z-30 flex h-20 shrink-0 items-center justify-center">
        <img
          src="/cellapp-logo.svg"
          alt="CellApp"
          className="animate-in fade-in slide-in-from-top-3 h-8 w-auto duration-700"
        />
      </header>

      {/* Hero card */}
      <section className="animate-in fade-in zoom-in-[0.98] relative z-10 mx-10 mb-3 mt-1 flex flex-1 flex-col items-center justify-center rounded-[2rem] bg-muted shadow-sm px-6 py-14 text-center duration-700 md:mx-16 md:px-14 md:py-20">

      {/* Menu button */}
      <button
        onClick={() => openMode(mode === "menu" ? "idle" : "menu")}
        aria-label="Open menu"
        aria-pressed={mode === "menu"}
        className={cn(
          "group absolute right-6 top-6 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full text-foreground transition-all duration-300 hover:scale-110 hover:bg-secondary/60 hover:text-accent-strong active:scale-90",
          mode === "menu" && "text-accent-strong",
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6 text-current"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {[
            { cx: 8, cy: 8 },
            { cx: 24, cy: 8 },
            { cx: 8, cy: 24 },
            { cx: 24, cy: 24 },
          ].map((p, i) => (
            <circle
              key={i}
              cx={p.cx}
              cy={p.cy}
              r="2.2"
              className="origin-center transition-all duration-300"
              style={{
                transform: mode === "menu" ? "scale(0)" : "scale(1)",
                opacity: mode === "menu" ? 0 : 1,
                transitionDelay: mode === "menu" ? `${i * 25}ms` : `${(3 - i) * 25}ms`,
              }}
            />
          ))}
          <line
            x1="8"
            y1="8"
            x2="24"
            y2="24"
            className="origin-center transition-all duration-300"
            style={{
              transform: mode === "menu" ? "scale(1) rotate(0deg)" : "scale(0) rotate(-45deg)",
              opacity: mode === "menu" ? 1 : 0,
              transitionDelay: mode === "menu" ? "120ms" : "0ms",
            }}
          />
          <line
            x1="24"
            y1="8"
            x2="8"
            y2="24"
            className="origin-center transition-all duration-300"
            style={{
              transform: mode === "menu" ? "scale(1) rotate(0deg)" : "scale(0) rotate(45deg)",
              opacity: mode === "menu" ? 1 : 0,
              transitionDelay: mode === "menu" ? "120ms" : "0ms",
            }}
          />
        </svg>
      </button>

      <div className="flex w-full flex-col items-center">

        <div>
          <h1 className="font-display text-4xl font-normal leading-[1.2] tracking-tight text-muted-foreground md:text-6xl">
            <span className="block">
              <Word delay={0}>Hey!</Word>
            </span>
            <span className="block">
              <Word delay={130}>Welcome</Word> <Word delay={230}>to</Word>{" "}
              <Word delay={330} className="font-medium text-[#51c4cc]">
                CellApp.
              </Word>
            </span>
          </h1>
          <h2 className="mt-4 font-sans text-xl font-normal leading-snug tracking-tight text-muted-foreground/80 md:text-2xl">
            <Word delay={550}>What</Word> <Word delay={630}>brings</Word> <Word delay={710}>you</Word>{" "}
            <Word delay={790}>here</Word> <Word delay={870}>today?</Word>
          </h2>
        </div>

        {/* Icon row */}
        <div className="animate-in fade-in slide-in-from-bottom-2 delay-[1050ms] mt-10 flex items-center gap-6 duration-700 fill-mode-both">
          <ActionButton
            icon={
              listening ? (
                <Waveform bars={4} className="h-5 text-current" />
              ) : (
                <MicIcon className="h-5 w-5" active={mode === "voice"} />
              )
            }
            label="Speak"
            active={mode === "voice"}
            listening={listening}
            hoverClass="group-hover:-translate-y-1.5 group-hover:scale-110"
            onClick={() => openMode("voice")}
          />
          <ActionButton
            icon={<GridIcon className="h-5 w-5" active={mode === "menu"} />}
            label="Menu"
            active={mode === "menu"}
            hoverClass="group-hover:rotate-45 group-hover:scale-110"
            onClick={() => openMode(mode === "menu" ? "idle" : "menu")}
          />
          <ActionButton
            icon={<ChatAudioIcon className="h-5 w-5" active={mode === "chat"} />}
            label="Chat"
            active={mode === "chat"}
            hoverClass="group-hover:-rotate-6 group-hover:scale-110"
            onClick={() => openMode(mode === "chat" ? "idle" : "chat")}
          />
        </div>

        {/* Reaction area — appears below the icons, never replaces the title */}
        {mode === "voice" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 mt-8 w-full max-w-2xl duration-500">
            <div
              ref={scrollRef}
              className={cn(
                "mx-auto max-h-[40vh] w-full overflow-y-auto rounded-3xl border bg-card/80 p-6 text-left backdrop-blur ring-soft shadow-inner transition-colors duration-300",
                listening ? "border-accent-strong/30" : "border-border",
              )}
            >
              <div className="space-y-4">
                {messages.length === 0 && (
                  listening ? (
                    <div className="flex justify-center py-2">
                      <Waveform bars={9} className="h-8 text-accent-strong" />
                    </div>
                  ) : (
                    <p className="text-center text-sm text-muted-foreground">Tap the mic to speak</p>
                  )
                )}
                {messages.map((m, i) => (
                  <MessageBubble key={i} role={m.role} content={m.content} />
                ))}
                {interim && <MessageBubble role="user" content={interim} muted />}
                {pending && (
                  <div className="flex gap-1 pl-1 text-muted-foreground">
                    <Dot /> <Dot delay={0.15} /> <Dot delay={0.3} />
                  </div>
                )}
              </div>
            </div>
            <div className="mt-8 flex items-center justify-center gap-5 text-sm">
              {listening ? (
                <button
                  onClick={stopVoice}
                  className="inline-flex items-center gap-3 rounded-full bg-accent-strong px-6 py-3.5 font-medium text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-accent-strong/90 hover:shadow-lg active:scale-95"
                >
                  <Square className="h-4 w-4" /> Stop Listening
                </button>
              ) : (
                <button
                  onClick={startVoice}
                  className="inline-flex items-center gap-3 rounded-full border border-accent-strong/30 bg-accent/10 px-6 py-3.5 font-medium text-accent-strong shadow-sm transition-all duration-300 hover:scale-105 hover:border-accent-strong/50 hover:bg-accent/15 hover:shadow-md active:scale-95"
                >
                  <Mic className="h-4 w-4" /> Start Recording
                </button>
              )}
              <button
                onClick={closePanel}
                className="rounded-full px-4 py-2.5 font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-accent-strong"
              >
                Exit
              </button>
            </div>
          </div>
        )}

        {mode === "menu" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 mt-8 w-full max-w-2xl duration-500">
            <div className="rounded-3xl border border-border bg-card/70 p-6 backdrop-blur ring-soft">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Menu — pick a keyword</p>
                <button onClick={closePanel} aria-label="Close" className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-accent-strong">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {MENU_ITEMS.map((item, i) => (
                  <button
                    key={item.to}
                    onClick={() => navigate({ to: item.to })}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className="group animate-in fade-in slide-in-from-bottom-1 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm fill-mode-both transition hover:-translate-y-0.5 hover:border-transparent hover:bg-accent hover:text-accent-foreground hover:shadow-md active:translate-y-0"
                  >
                    <span className="font-medium">{item.keyword}</span>
                    <span className="text-xs text-muted-foreground group-hover:text-accent-foreground/70">{item.hint}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "chat" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 mt-8 w-full max-w-2xl duration-500">
            {(messages.length > 0 || pending) && (
              <div
                ref={scrollRef}
                className="mb-4 max-h-[40vh] w-full overflow-y-auto rounded-3xl border border-border bg-card/70 p-6 text-left backdrop-blur ring-soft"
              >
                <div className="space-y-4">
                  {messages.map((m, i) => (
                    <MessageBubble key={i} role={m.role} content={m.content} />
                  ))}
                  {pending && (
                    <div className="flex gap-1 pl-1 text-muted-foreground">
                      <Dot /> <Dot delay={0.15} /> <Dot delay={0.3} />
                    </div>
                  )}
                </div>
              </div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input, "chat");
              }}
              className="flex w-full items-center gap-2 rounded-full border border-border bg-card/80 p-2 pl-5 backdrop-blur ring-soft transition-colors duration-300 focus-within:border-accent-strong/40"
            >
              <input
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask CellApp anything…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={pending || !input.trim()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-strong text-white shadow-sm transition hover:scale-105 hover:shadow-md active:scale-95 disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={closePanel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:scale-105 hover:bg-secondary hover:text-accent-strong active:scale-95"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>
      </section>
    </main>
  );
}

function Word({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span
      className={cn("animate-in fade-in slide-in-from-bottom-3 fill-mode-both inline-block duration-500 ease-out", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </span>
  );
}

function ActionButton({
  icon,
  label,
  active,
  listening,
  hoverClass,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  listening?: boolean;
  hoverClass?: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="group flex items-center justify-center"
      aria-pressed={active}
    >
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full border shadow-sm transition-all duration-300 ease-out group-active:translate-y-0 group-active:scale-90 group-active:duration-100",
          hoverClass ?? "group-hover:-translate-y-1 group-hover:scale-110",
          "group-hover:shadow-lg",
          active
            ? "border-[#51c4cc] bg-[#51c4cc] text-white shadow-md"
            : "border-border bg-card/90 text-foreground group-hover:border-accent/50 group-hover:text-accent-strong",
          listening && active && "pulse-mic",
        )}
      >
        {icon}
      </span>
    </button>
  );
}

function GridIcon({ className, active }: { className?: string; active?: boolean }) {
  const squares = [
    { x: 3, y: 3 },
    { x: 14, y: 3 },
    { x: 14, y: 14 },
    { x: 3, y: 14 },
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={active ? "#ffffff" : "#1b6a70"}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {squares.map((s, i) => (
        <rect
          key={i}
          x={s.x}
          y={s.y}
          width="7"
          height="7"
          rx="1.5"
          style={{
            fill: active ? "#ffffff" : "none",
            transformBox: "fill-box",
            transformOrigin: "center",
            animationDelay: `${i * 90}ms`,
          }}
          className={cn(
            "transition-[fill] duration-200",
            !active && "group-hover:animate-[grid-pop_0.9s_cubic-bezier(.34,1.56,.64,1)_infinite] group-hover:fill-[#51c4cc]",
          )}
        />
      ))}
    </svg>
  );
}

function MicIcon({ className, active }: { className?: string; active?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={active ? "#ffffff" : "#1b6a70"}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="2"
        width="6"
        height="13"
        rx="3"
        style={{
          fill: active ? "#ffffff" : "#51c4cc",
          stroke: "none",
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
        className="group-hover:animate-[mic-capsule-kick_0.6s_cubic-bezier(.34,1.56,.64,1)_1]"
      />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <path d="M12 19v3" />
      <path
        d="M17.3 7.7c1 1 1.6 2.2 1.6 3.5s-.6 2.5-1.6 3.5"
        style={{ transformBox: "fill-box", transformOrigin: "left center" }}
        className="opacity-0 group-hover:animate-[mic-wave_1.2s_cubic-bezier(.16,1,.3,1)_infinite]"
      />
      <path
        d="M19.6 5.4c1.9 1.9 2.9 4.1 2.9 5.8s-1 3.9-2.9 5.8"
        style={{ transformBox: "fill-box", transformOrigin: "left center" }}
        className="opacity-0 group-hover:animate-[mic-wave_1.2s_cubic-bezier(.16,1,.3,1)_400ms_infinite]"
      />
    </svg>
  );
}

function ChatAudioIcon({ className, active }: { className?: string; active?: boolean }) {
  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <MessageCircle
        className="h-full w-full group-hover:animate-[bubble-kick_0.6s_cubic-bezier(.34,1.56,.64,1)_1]"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        color={active ? "#ffffff" : "#1b6a70"}
        strokeWidth={1.75}
      />
      <span
        className={cn(
          "absolute inset-0 flex translate-y-1 scale-75 items-center justify-center pb-[16%] opacity-0 transition-all duration-[400ms] ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
          active ? "text-white" : "text-[#51c4cc]",
        )}
      >
        <Waveform bars={3} className="h-[42%] gap-[1.5px]" />
      </span>
    </span>
  );
}

function Waveform({ bars = 5, className }: { bars?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="waveform-bar w-1 rounded-full bg-current"
          style={{
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.7 + (i % 3) * 0.2}s`,
          }}
        />
      ))}
    </span>
  );
}

function MessageBubble({ role, content, muted }: { role: "user" | "assistant"; content: string; muted?: boolean }) {
  if (role === "user") {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-1 flex justify-end duration-300">
        <div
          className={cn(
            "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground",
            muted && "opacity-60",
          )}
        >
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="animate-in fade-in slide-in-from-bottom-1 flex justify-start duration-300">
      <div className="max-w-[90%] text-foreground">
        <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-current"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}
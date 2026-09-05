import { useEffect, useRef, useState } from 'react'
import {
  generateBotResponse,
  ChatMessage,
  ProjectContext,
  BotResponse,
} from './chatbotEngine'
import { TechRecommendation, LearningCurve, CostTier } from './techStackData'
import { useChatData } from './hooks/useChatData'

const lcColors: Record<LearningCurve, string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Intermediate: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Advanced: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

const costColors: Record<CostTier, string> = {
  Free: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Low: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  High: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  Enterprise: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

function formatTime(ts: number) {
  const d = new Date(ts)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function parseMarkdown(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('- ')) {
      return (
        <div key={i} className="flex gap-1.5 text-sm leading-relaxed">
          <span className="text-indigo-400">•</span>
          <span dangerouslySetInnerHTML={{ __html: inlineMd(line.slice(2)) }} />
        </div>
      )
    }
    if (line.trim() === '') return <div key={i} className="h-1.5" />
    return (
      <div
        key={i}
        className="text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: inlineMd(line) }}
      />
    )
  })
}

function inlineMd(text: string) {
  return text
    .replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="text-slate-100 font-semibold">$1</strong>',
    )
    .replace(
      /`([^`]+)`/g,
      '<code class="rounded bg-slate-800 px-1 py-0.5 text-[12px] text-indigo-200">$1</code>',
    )
}

function TechMiniCard({ card }: { card: TechRecommendation }) {
  return (
    <div className="mt-2 rounded-lg border border-slate-700/60 bg-slate-900/60 p-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-xs font-semibold text-slate-100">
              {card.name}
            </span>
            {card.indiaNote ? <span className="text-xs">🇮🇳</span> : null}
          </div>
        </div>
        {card.url ? (
          <a
            href={card.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded border border-slate-700 px-1 text-[10px] text-indigo-300 transition hover:border-indigo-500 hover:text-indigo-200"
          >
            ↗
          </a>
        ) : null}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1">
        <span
          className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium ${lcColors[card.learningCurve]}`}
        >
          {card.learningCurve}
        </span>
        <span
          className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium ${costColors[card.costTier]}`}
        >
          {card.costTier}
        </span>
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
        {card.description}
      </p>
    </div>
  )
}

function Message({
  msg,
  index,
  onSuggestion,
}: {
  msg: ChatMessage
  index: number
  onSuggestion?: (text: string) => void
}) {
  const isUser = msg.role === 'user'
  const isSystem = msg.role === 'system'

  if (isSystem) {
    return (
      <div
        className="animate-fade-in flex justify-center"
        style={{ animationDelay: `${index * 30}ms` }}
      >
        <div className="max-w-[90%] rounded-full border border-slate-800/60 bg-slate-900/40 px-3 py-1 text-center text-[10px] leading-relaxed text-slate-500">
          {msg.text}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`flex animate-slide-in-right ${isUser ? 'justify-end' : 'justify-start'}`}
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <div
        className={`flex max-w-[88%] flex-col ${isUser ? 'items-end' : 'items-start'}`}
      >
        <div
          className={[
            'rounded-2xl px-3.5 py-2.5 shadow-sm',
            isUser
              ? 'rounded-br-md bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-indigo-500/10'
              : 'rounded-bl-md border border-slate-800/80 bg-slate-900/80 text-slate-200 backdrop-blur-sm',
          ].join(' ')}
        >
          <div className="space-y-0.5">{parseMarkdown(msg.text)}</div>

          {msg.cards && msg.cards.length > 0 ? (
            <div className="mt-2 space-y-1.5">
              {msg.cards.map((c) => (
                <TechMiniCard key={c.name} card={c} />
              ))}
            </div>
          ) : null}
        </div>

        {msg.suggestions && msg.suggestions.length > 0 ? (
          <div className="mt-1.5 flex max-w-full flex-wrap gap-1">
            {msg.suggestions.map((s) => (
              <SuggestionChip key={s} text={s} onSend={onSuggestion} />
            ))}
          </div>
        ) : null}

        <span className="mt-0.5 px-1 text-[10px] text-slate-600">
          {formatTime(msg.timestamp)}
        </span>
      </div>
    </div>
  )
}

function SuggestionChip({
  text,
  onSend,
}: {
  text: string
  onSend?: (t: string) => void
}) {
  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSend?.(text)
    }
  }
  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => onSend?.(text)}
      onKeyDown={handleKey}
      className="cursor-pointer rounded-full border border-slate-700/80 bg-slate-900/60 px-2.5 py-0.5 text-[11px] text-slate-300 transition-all duration-200 ease-out hover:-translate-y-px hover:border-indigo-500/60 hover:bg-indigo-500/10 hover:text-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
    >
      {text}
    </span>
  )
}

/** Inline confirm bar — replaces browser confirm() */
function InlineConfirm({
  message,
  onConfirm,
  onCancel,
}: {
  message: string
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <div className="animate-toast-in flex items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2">
      <span className="text-[11px] text-rose-200">{message}</span>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-rose-500/80 px-2 py-0.5 text-[10px] font-medium text-white transition hover:bg-rose-500"
        >
          Yes
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-[10px] text-slate-300 transition hover:border-slate-600"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export function ChatBot({ context }: { context: ProjectContext }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [hasUnread, setHasUnread] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const { messages, addMessage, clearHistory } = useChatData(context)

  useEffect(() => {
    if (!scrollRef.current) return
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  useEffect(() => {
    if (!open && messages.length > 0) {
      const last = messages[messages.length - 1]
      if (last.role === 'bot') setHasUnread(true)
    } else {
      setHasUnread(false)
    }
  }, [messages, open])

  function sendMessage(text: string) {
    const q = text.trim()
    if (!q) return
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      text: q,
      timestamp: Date.now(),
    }
    addMessage(userMsg)
    setInput('')
    setTyping(true)

    const delay = 500 + Math.random() * 700
    setTimeout(() => {
      const resp: BotResponse = generateBotResponse(q, context)
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-b`,
        role: 'bot',
        text: resp.text,
        suggestions: resp.suggestions,
        cards: resp.cards,
        timestamp: Date.now(),
        contextUsed: { category: context.category, users: context.users },
      }
      addMessage(botMsg)
      setTyping(false)
    }, delay)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    sendMessage(input)
  }

  function confirmClearHistory() {
    setConfirmClear(false)
    clearHistory()
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v)
          setConfirmClear(false)
        }}
        className={[
          'fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ease-out',
          'border border-indigo-400/30 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/30',
          'hover:scale-110 hover:shadow-2xl hover:shadow-indigo-500/40',
          open ? 'scale-95 rotate-90' : 'animate-pulse-glow',
        ].join(' ')}
        aria-label={open ? 'Close AI co-founder chat' : 'Open AI co-founder chat'}
        aria-expanded={open}
      >
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
          </svg>
        )}
        {hasUnread ? (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-slate-950 bg-rose-500 text-[9px] font-bold text-white">
            !
          </span>
        ) : null}
      </button>

      {/* Chat window */}
      {open ? (
        <div className="animate-slide-up fixed bottom-24 right-5 z-50 flex w-[400px] max-w-[calc(100vw-1.25rem)] flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/95 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl"
          style={{ height: 'min(580px, calc(100svh - 7rem))' }}
        >
          {/* Header */}
          <div className="relative shrink-0 overflow-hidden border-b border-slate-800/80 bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-pink-500/10 px-4 py-3">
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/20 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-base shadow-lg shadow-indigo-500/30">
                    🤖
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 bg-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-100">
                    AI Co-Founder
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <span>Online</span>
                    <span className="h-0.5 w-0.5 rounded-full bg-slate-600" />
                    <span>remembers your project</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmClear((v) => !v)}
                className="rounded-md border border-slate-800/80 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-400 transition-all duration-200 hover:border-rose-500/40 hover:text-rose-300 hover:scale-105"
                title="Clear chat history"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Inline confirm for clear */}
          {confirmClear ? (
            <div className="shrink-0 border-b border-slate-800/80 bg-slate-900/40 px-3 py-2">
              <InlineConfirm
                message="Clear all chat history?"
                onConfirm={confirmClearHistory}
                onCancel={() => setConfirmClear(false)}
              />
            </div>
          ) : null}

          {/* Context strip */}
          <div className="flex shrink-0 items-center gap-1.5 border-b border-slate-800/80 bg-slate-900/40 px-3 py-2 text-[10px]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Context
            </span>
            <div className="flex flex-1 flex-wrap items-center gap-1">
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-indigo-200">
                {context.category}
              </span>
              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-1.5 py-0.5 text-purple-200">
                {context.users} users
              </span>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-3 py-3"
          >
            {messages.map((m, i) => (
              <Message
                key={m.id}
                msg={m}
                index={i}
                onSuggestion={sendMessage}
              />
            ))}
            {typing ? (
              <div className="flex animate-fade-in justify-start">
                <div className="rounded-2xl rounded-bl-md border border-slate-800/80 bg-slate-900/80 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-slate-800/80 bg-slate-900/40 px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your stack…"
              className="flex-1 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 transition-all focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-all duration-200 hover:from-indigo-400 hover:to-indigo-500 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              aria-label="Send message"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </form>
        </div>
      ) : null}
    </>
  )
}

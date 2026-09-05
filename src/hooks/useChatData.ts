import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { getWelcomeMessage, type ChatMessage, type ProjectContext } from '../chatbotEngine'
import type { StartupCategory, TechRecommendation, UserScale } from '../techStackData'

type CtxUsed = NonNullable<ChatMessage['contextUsed']>

const LS_STORAGE_KEY = 'aicofounder_chat_history_v1'
const LS_CONTEXT_KEY = 'aicofounder_chat_context_v1'
const MAX_MESSAGES = 100  // cap to avoid very large DB queries

function dbRowToMessage(row: {
  message_id: string
  role: string
  text: string
  timestamp: number
  suggestions: string[]
  cards_json: unknown
  context_category: string | null
  context_users: string | null
}): ChatMessage {
  let cards: TechRecommendation[] = []
  try {
    if (Array.isArray(row.cards_json)) {
      cards = row.cards_json as TechRecommendation[]
    }
  } catch {
    // ignore
  }

  return {
    id: row.message_id,
    role: row.role as ChatMessage['role'],
    text: row.text,
    timestamp: row.timestamp,
    suggestions: row.suggestions ?? [],
    cards: cards.length > 0 ? cards : undefined,
    contextUsed: row.context_category
      ? { category: row.context_category as StartupCategory, users: row.context_users as UserScale }
      : (undefined as CtxUsed | undefined),
  }
}

export function useChatData(context: ProjectContext) {
  const { user } = useAuth()
  const [messages, setMessagesState] = useState<ChatMessage[]>([])
  const [dbLoading, setDbLoading] = useState(false)
  const initialized = useRef(false)
  const lastContextKeyRef = useRef('')

  // ── Load ─────────────────────────────────────────────
  useEffect(() => {
    async function load() {
      if (user && supabase) {
        setDbLoading(true)
        const { data: rows } = await supabase
          .from('chat_messages')
          .select('*')
          .eq('user_id', user.id)
          .order('timestamp', { ascending: true })
          .limit(MAX_MESSAGES)

        if (rows && rows.length > 0) {
          setMessagesState(rows.map(dbRowToMessage))
        } else {
          // No DB records — check localStorage for migration
          try {
            const raw = localStorage.getItem(LS_STORAGE_KEY)
            if (raw) {
              const parsed: ChatMessage[] = JSON.parse(raw)
              if (parsed.length > 0) {
                setMessagesState(parsed)
                // Migrate to DB
                const inserts = parsed.slice(-MAX_MESSAGES).map((m) => ({
                  user_id: user.id,
                  message_id: m.id,
                  role: m.role,
                  text: m.text,
                  timestamp: m.timestamp,
                  suggestions: m.suggestions ?? [],
                  cards_json: m.cards ?? [],
                  context_category: m.contextUsed?.category ?? null,
                  context_users: m.contextUsed?.users ?? null,
                }))
                supabase!
                  .from('chat_messages')
                  .upsert(inserts, { onConflict: 'user_id,message_id', ignoreDuplicates: true })
                  .then(() => {})
                setDbLoading(false)
                initialized.current = true
                return
              }
            }
          } catch {
            // ignore
          }
          // Brand new user
          setMessagesState([getWelcomeMessage(context)])
        }
        setDbLoading(false)
      } else {
        // Anonymous: load from localStorage
        try {
          const raw = localStorage.getItem(LS_STORAGE_KEY)
          const lastCtx = localStorage.getItem(LS_CONTEXT_KEY)
          lastContextKeyRef.current = lastCtx ?? ''
          if (raw) {
            const parsed: ChatMessage[] = JSON.parse(raw)
            if (parsed.length > 0) {
              setMessagesState(parsed)
              initialized.current = true
              return
            }
          }
        } catch {
          // ignore
        }
        setMessagesState([getWelcomeMessage(context)])
      }
      initialized.current = true
    }

    load()
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Save a single new message ─────────────────────────
  const addMessage = useCallback(
    (msg: ChatMessage) => {
      setMessagesState((prev) => [...prev, msg])

      if (user && supabase) {
        supabase
          .from('chat_messages')
          .upsert(
            {
              user_id: user.id,
              message_id: msg.id,
              role: msg.role,
              text: msg.text,
              timestamp: msg.timestamp,
              suggestions: msg.suggestions ?? [],
              cards_json: msg.cards ?? [],
              context_category: msg.contextUsed?.category ?? null,
              context_users: msg.contextUsed?.users ?? null,
            },
            { onConflict: 'user_id,message_id', ignoreDuplicates: true },
          )
          .then(() => {})
      }
    },
    [user],
  )

  // ── Persist all messages to localStorage (anonymous) ──
  useEffect(() => {
    if (!initialized.current) return
    if (!user) {
      try {
        localStorage.setItem(LS_STORAGE_KEY, JSON.stringify(messages))
      } catch {
        // ignore
      }
    }
  }, [messages, user])

  // ── Context change system message ─────────────────────
  useEffect(() => {
    if (!initialized.current || messages.length === 0) return
    const ctxKey = `${context.category}|${context.users}|${context.hosting}`
    if (lastContextKeyRef.current && lastContextKeyRef.current !== ctxKey) {
      const sysMsg: ChatMessage = {
        id: `msg-${Date.now()}-ctx`,
        role: 'system',
        text: `Project updated → ${context.category} · ${context.users} users · ${context.hosting}`,
        timestamp: Date.now(),
      }
      addMessage(sysMsg)
    }
    lastContextKeyRef.current = ctxKey
    if (!user) {
      try { localStorage.setItem(LS_CONTEXT_KEY, ctxKey) } catch { /* ignore */ }
    }
  }, [context.category, context.users, context.hosting]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Clear history ─────────────────────────────────────
  const clearHistory = useCallback(async () => {
    if (user && supabase) {
      await supabase
        .from('chat_messages')
        .delete()
        .eq('user_id', user.id)
    } else {
      try { localStorage.removeItem(LS_STORAGE_KEY) } catch { /* ignore */ }
    }
    setMessagesState([getWelcomeMessage(context)])
  }, [user, context])

  return { messages, addMessage, clearHistory, dbLoading }
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import type { StartupCategory } from '../techStackData'

const LS_KEY_PREFIX = 'roadmap_progress_v1_'

export function useRoadmapData(category: StartupCategory) {
  const { user } = useAuth()
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [dbLoading, setDbLoading] = useState(false)
  const storageKey = `${LS_KEY_PREFIX}${category}`

  // ── Load ─────────────────────────────────────────────
  useEffect(() => {
    if (user && supabase) {
      // Signed in → load from DB
      setDbLoading(true)
      supabase
        .from('roadmap_progress')
        .select('task_ids')
        .eq('user_id', user.id)
        .eq('category', category)
        .single()
        .then(({ data }) => {
          if (data?.task_ids) {
            setCompleted(new Set(data.task_ids))
          } else {
            // No DB record yet — check if there's localStorage data to migrate
            try {
              const raw = localStorage.getItem(storageKey)
              if (raw) {
                const ids: string[] = JSON.parse(raw)
                if (ids.length > 0) {
                  setCompleted(new Set(ids))
                  // Migrate to DB silently
                  supabase!
                    .from('roadmap_progress')
                    .upsert(
                      {
                        user_id: user.id,
                        category,
                        task_ids: ids,
                        updated_at: new Date().toISOString(),
                      },
                      { onConflict: 'user_id,category' },
                    )
                    .then(() => {})
                }
              }
            } catch {
              // ignore
            }
          }
          setDbLoading(false)
        })
    } else {
      // Anonymous → load from localStorage
      try {
        const raw = localStorage.getItem(storageKey)
        if (raw) setCompleted(new Set(JSON.parse(raw)))
        else setCompleted(new Set())
      } catch {
        setCompleted(new Set())
      }
    }
  }, [user, category, storageKey])

  // ── Save ─────────────────────────────────────────────
  const persistRef = useRef<(ids: Set<string>) => void>(() => {})
  useEffect(() => {
    persistRef.current = (ids: Set<string>) => {
      const arr = Array.from(ids)
      if (user && supabase) {
        supabase
          .from('roadmap_progress')
          .upsert(
            {
              user_id: user.id,
              category,
              task_ids: arr,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'user_id,category' },
          )
          .then(() => {})
      } else {
        try {
          localStorage.setItem(storageKey, JSON.stringify(arr))
        } catch {
          // ignore
        }
      }
    }
  }, [user, category, storageKey])

  // ── Public API ────────────────────────────────────────
  const toggle = useCallback((id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      persistRef.current(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    const empty = new Set<string>()
    setCompleted(empty)
    persistRef.current(empty)
  }, [])

  return { completed, toggle, reset, dbLoading }
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import type { StartupCategory, UserScale } from '../techStackData'

type HostingPreference = 'Cloud Serverless' | 'Self-Hosted / VPS' | 'Managed PaaS'

interface ProjectData {
  category: StartupCategory
  users: UserScale
  hosting: HostingPreference
}

const DEFAULTS: ProjectData = {
  category: 'AI Agent SaaS',
  users: '10K',
  hosting: 'Cloud Serverless',
}

export function useProjectData() {
  const { user } = useAuth()
  const [data, setData] = useState<ProjectData>(DEFAULTS)
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const initialized = useRef(false)

  // Load from DB when user signs in
  useEffect(() => {
    if (!user || !supabase) {
      initialized.current = true
      return
    }

    supabase
      .from('user_projects')
      .select('category, users, hosting')
      .eq('user_id', user.id)
      .single()
      .then(({ data: row }) => {
        if (row) {
          setData({
            category: row.category as StartupCategory,
            users: row.users as UserScale,
            hosting: row.hosting as HostingPreference,
          })
        }
        initialized.current = true
      })
  }, [user])

  // Debounced save to DB
  function save(next: ProjectData) {
    if (!user || !supabase || !initialized.current) return
    if (saveTimeout.current) clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(() => {
      supabase!
        .from('user_projects')
        .upsert(
          { user_id: user.id, ...next, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' },
        )
        .then(() => {})
    }, 800)
  }

  function setCategory(category: StartupCategory) {
    const next = { ...data, category }
    setData(next)
    save(next)
  }
  function setUsers(users: UserScale) {
    const next = { ...data, users }
    setData(next)
    save(next)
  }
  function setHosting(hosting: HostingPreference) {
    const next = { ...data, hosting }
    setData(next)
    save(next)
  }

  return { ...data, setCategory, setUsers, setHosting }
}

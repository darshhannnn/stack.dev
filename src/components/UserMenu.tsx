import { useRef, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

interface UserMenuProps {
  onSignIn: () => void
}

export function UserMenu({ onSignIn }: UserMenuProps) {
  const { user, signOut, loading, isConfigured } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Get initials from display name or email
  function getInitials(user: NonNullable<ReturnType<typeof useAuth>['user']>) {
    const name = user.user_metadata?.full_name as string | undefined
    const email = user.email ?? ''
    if (name) {
      return name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    }
    return email.slice(0, 2).toUpperCase()
  }

  if (loading) {
    return (
      <div className="h-7 w-20 animate-pulse rounded-full bg-slate-800/60" />
    )
  }

  if (!user) {
    return (
      <button
        type="button"
        onClick={onSignIn}
        className="flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1 text-[11px] font-medium text-slate-300 transition-all duration-200 hover:border-indigo-500/60 hover:bg-indigo-500/10 hover:text-indigo-200 hover:scale-105"
      >
        {isConfigured ? (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Sign in
          </>
        ) : (
          <>
            <span>⚙️</span>
            Setup auth
          </>
        )}
      </button>
    )
  }

  const avatarUrl = user.user_metadata?.avatar_url as string | undefined
  const displayName = (user.user_metadata?.full_name as string | undefined) ?? user.email ?? 'User'
  const initials = getInitials(user)

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/60 py-1 pl-1 pr-2.5 text-[11px] text-slate-300 transition-all duration-200 hover:border-indigo-500/40 hover:bg-slate-900"
        aria-haspopup="true"
        aria-expanded={menuOpen}
      >
        {/* Avatar */}
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={displayName}
            className="h-6 w-6 rounded-full object-cover ring-1 ring-indigo-500/30"
          />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-[9px] font-bold text-white ring-1 ring-indigo-500/30">
            {initials}
          </div>
        )}
        <span className="max-w-[100px] truncate">{displayName.split(' ')[0]}</span>
        {/* Cloud sync badge */}
        <span className="inline-flex items-center gap-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-medium text-emerald-300">
          ☁ Sync
        </span>
      </button>

      {/* Dropdown */}
      {menuOpen ? (
        <div className="animate-content-fade absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/95 shadow-xl shadow-indigo-500/10 backdrop-blur-xl">
          {/* User info */}
          <div className="border-b border-slate-800/80 px-3 py-2.5">
            <div className="flex items-center gap-2.5">
              {avatarUrl ? (
                <img src={avatarUrl} alt={displayName} className="h-8 w-8 rounded-full object-cover ring-1 ring-indigo-500/30" />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-bold text-white">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-slate-100">{displayName}</div>
                <div className="truncate text-[10px] text-slate-500">{user.email}</div>
              </div>
            </div>
          </div>

          {/* Sync status */}
          <div className="border-b border-slate-800/80 px-3 py-2">
            <div className="flex items-center gap-2 text-[10px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Cloud sync active
            </div>
            <p className="mt-0.5 text-[9px] text-slate-600">
              Roadmap, chat & settings saved to Supabase
            </p>
          </div>

          {/* Sign out */}
          <div className="p-1.5">
            <button
              type="button"
              onClick={() => { signOut(); setMenuOpen(false) }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign out
            </button>
          </div>
        </div>
      ) : null}

      {/* Click-outside close */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
    </div>
  )
}

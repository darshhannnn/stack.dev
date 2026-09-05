import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const SETUP_SQL_SNIPPET = `-- Run in Supabase SQL Editor
create table if not exists user_projects ( ... );
create table if not exists roadmap_progress ( ... );
create table if not exists chat_messages ( ... );
-- See supabase-schema.sql in the project root`

const ENV_SNIPPET = `VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...`

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-[10px] text-slate-400 transition hover:border-indigo-500/60 hover:text-indigo-200"
    >
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  )
}

interface AuthModalProps {
  onClose: () => void
}

export function AuthModal({ onClose }: AuthModalProps) {
  const { signInWithGoogle, isConfigured, loading } = useAuth()
  const [signingIn, setSigningIn] = useState(false)

  async function handleGoogle() {
    setSigningIn(true)
    await signInWithGoogle()
    setSigningIn(false)
  }

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Blur overlay — clicking this closes the modal */}
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal — stop click propagation so clicking inside doesn't close */}
      <div
        className="animate-slide-up relative w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/95 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/15 blur-3xl" />

        {/* Header */}
        <div className="relative border-b border-slate-800/80 bg-gradient-to-r from-indigo-500/10 via-purple-500/8 to-transparent px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-lg shadow-lg shadow-indigo-500/30">
                {isConfigured ? '🔐' : '⚙️'}
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-100">
                  {isConfigured ? 'Sign in to stack.dev' : 'Setup Required'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {isConfigured ? 'Sync your progress across devices' : 'Connect Supabase to enable auth'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1 text-[11px] text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto px-6 py-5">
          {isConfigured ? (
            /* ─── CONFIGURED: show sign-in button ─── */
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-400">
                Sign in with your Google account to sync your roadmap progress,
                chat history, and project settings across devices.
              </p>

              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-3">
                <div className="flex flex-col gap-1.5 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Roadmap progress synced to cloud
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Chat history saved across sessions
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Project settings remembered
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogle}
                disabled={signingIn || loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700/80 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 shadow-lg transition-all duration-200 hover:bg-white/10 hover:border-slate-600 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {signingIn ? (
                  <svg className="h-4 w-4 animate-spin text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  /* Google icon */
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                {signingIn ? 'Redirecting to Google…' : 'Continue with Google'}
              </button>

              <p className="text-center text-[10px] text-slate-600">
                No account required for anonymous use · Data stored in your Supabase project
              </p>
            </div>
          ) : (
            /* ─── NOT CONFIGURED: show setup guide ─── */
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-400">
                Google sign-in requires a Supabase project. Follow these steps to enable it in ~5 minutes:
              </p>

              {/* Step 1 */}
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300 ring-1 ring-indigo-500/30">1</span>
                  <span className="text-xs font-semibold text-slate-200">Create a free Supabase project</span>
                </div>
                <a
                  href="https://supabase.com/dashboard/new/_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] text-indigo-300 transition hover:text-indigo-200"
                >
                  supabase.com/dashboard/new ↗
                </a>
              </div>

              {/* Step 2 */}
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300 ring-1 ring-indigo-500/30">2</span>
                  <span className="text-xs font-semibold text-slate-200">Create <code className="rounded bg-slate-800 px-1 text-indigo-200">.env.local</code> in project root</span>
                </div>
                <div className="relative rounded-lg bg-slate-950/80 p-2.5 font-mono text-[10px] text-slate-300">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-wider text-slate-500">.env.local</span>
                    <CopyButton text={ENV_SNIPPET} />
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-slate-400">{ENV_SNIPPET}</pre>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-500">
                  Find these in Supabase → Project Settings → API
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300 ring-1 ring-indigo-500/30">3</span>
                  <span className="text-xs font-semibold text-slate-200">Run the SQL schema</span>
                </div>
                <div className="relative rounded-lg bg-slate-950/80 p-2.5 font-mono text-[10px] text-slate-300">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-wider text-slate-500">Supabase SQL Editor</span>
                    <CopyButton text={SETUP_SQL_SNIPPET} />
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-slate-500">{SETUP_SQL_SNIPPET}</pre>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-500">
                  Full schema in <code className="text-slate-400">supabase-schema.sql</code> in your project root
                </p>
              </div>

              {/* Step 4 */}
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-3">
                <div className="mb-1 flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-[10px] font-bold text-indigo-300 ring-1 ring-indigo-500/30">4</span>
                  <span className="text-xs font-semibold text-slate-200">Enable Google OAuth in Supabase</span>
                </div>
                <p className="text-[10px] text-slate-500">
                  Dashboard → Authentication → Providers → Google → enable and paste your Google Cloud OAuth Client ID + Secret
                </p>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                <p className="text-[11px] text-amber-200/80">
                  💡 After adding <code className="text-amber-200">.env.local</code>, restart the dev server with <code className="text-amber-200">npm run dev</code> and this modal will show the Google sign-in button.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

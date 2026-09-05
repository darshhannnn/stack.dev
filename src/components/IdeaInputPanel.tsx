import { useState } from 'react'
import type { StartupCategory, UserScale } from '../techStackData'
import { validateIdea, type IdeaInput, type IdeaValidation } from '../lib/stackEngine'

const CATEGORIES: StartupCategory[] = [
  'AI Agent SaaS',
  'Real-time Analytics Dashboard',
  'Full-Stack Mobile/Web App',
  'High-Throughput API Service',
]

const SCALES: UserScale[] = ['1K', '10K', '100K', '1M']
const MARKETS = ['B2B', 'B2C', 'B2B2C'] as const
const MONETIZATIONS = ['freemium', 'subscription', 'usage-based', 'one-time', 'ads'] as const

const scoreColor = (s: number) => s >= 8 ? 'text-emerald-300' : s >= 6 ? 'text-amber-300' : 'text-rose-300'
const scoreBg = (s: number) => s >= 8 ? 'bg-emerald-500/20' : s >= 6 ? 'bg-amber-500/20' : 'bg-rose-500/20'

export function IdeaInputPanel() {
  const [input, setInput] = useState<IdeaInput>({
    name: '',
    description: '',
    targetMarket: 'B2B',
    category: 'AI Agent SaaS',
    users: '10K',
    monetization: 'subscription',
  })
  const [result, setResult] = useState<IdeaValidation | null>(null)

  function handleValidate() {
    if (!input.name.trim()) return
    setResult(validateIdea(input))
  }

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Startup Name</label>
          <input
            type="text"
            value={input.name}
            onChange={(e) => setInput({ ...input, name: e.target.value })}
            placeholder="e.g., IndiAI, FarmConnect, PayReconcile"
            className="w-full rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Idea Description</label>
          <textarea
            value={input.description}
            onChange={(e) => setInput({ ...input, description: e.target.value })}
            placeholder="What does your startup do? Who is it for?"
            rows={3}
            className="w-full rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Target Market</label>
          <div className="flex gap-1.5">
            {MARKETS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setInput({ ...input, targetMarket: m })}
                className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                  input.targetMarket === m
                    ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Monetization</label>
          <div className="flex flex-wrap gap-1.5">
            {MONETIZATIONS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setInput({ ...input, monetization: m })}
                className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-medium capitalize transition-all ${
                  input.monetization === m
                    ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Category</label>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setInput({ ...input, category: c })}
                className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-medium transition-all ${
                  input.category === c
                    ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Target Scale</label>
          <div className="flex gap-1.5">
            {SCALES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setInput({ ...input, users: s })}
                className={`flex-1 rounded-lg border px-2 py-2 text-xs font-medium transition-all ${
                  input.users === s
                    ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleValidate}
        disabled={!input.name.trim()}
        className="rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-indigo-400 hover:to-purple-500 hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
      >
        Validate Idea
      </button>

      {/* Results */}
      {result && (
        <div className="space-y-4 animate-content-fade">
          {/* Score Overview */}
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              { label: 'Overall', score: result.overallScore },
              { label: 'Feasibility', score: result.feasibilityScore },
              { label: 'Complexity', score: result.complexityScore },
              { label: 'Market', score: result.marketReadiness },
            ].map((d) => (
              <div key={d.label} className={`glass rounded-xl p-3 ${scoreBg(d.score)}`}>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{d.label}</div>
                <div className={`mt-1 text-2xl font-bold ${scoreColor(d.score)}`}>{d.score}/10</div>
              </div>
            ))}
          </div>

          <div className="glass rounded-xl p-4">
            <div className="text-sm font-medium text-slate-200">Verdict</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{result.verdict}</p>
          </div>

          {/* Strengths & Risks */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="glass rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Strengths</div>
              <ul className="mt-2 space-y-1">
                {result.strengths.map((s) => (
                  <li key={s} className="flex gap-1.5 text-xs text-slate-300">
                    <span className="text-emerald-500">+</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-rose-400">Risks</div>
              <ul className="mt-2 space-y-1">
                {result.risks.map((r) => (
                  <li key={r} className="flex gap-1.5 text-xs text-slate-300">
                    <span className="text-rose-500">!</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Niche & Pivot */}
          {(result.nicheSuggestions.length > 0 || result.pivotSuggestions.length > 0) && (
            <div className="grid gap-3 md:grid-cols-2">
              {result.nicheSuggestions.length > 0 && (
                <div className="glass rounded-xl p-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Niche Ideas</div>
                  <ul className="mt-2 space-y-1">
                    {result.nicheSuggestions.map((n) => (
                      <li key={n} className="flex gap-1.5 text-xs text-slate-300">
                        <span className="text-sky-500">&#9679;</span>{n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {result.pivotSuggestions.length > 0 && (
                <div className="glass rounded-xl p-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Pivot Ideas</div>
                  <ul className="mt-2 space-y-1">
                    {result.pivotSuggestions.map((p) => (
                      <li key={p} className="flex gap-1.5 text-xs text-slate-300">
                        <span className="text-amber-500">&#9654;</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

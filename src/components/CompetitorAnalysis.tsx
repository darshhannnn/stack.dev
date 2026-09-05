import { useState } from 'react'
import type { StartupCategory } from '../techStackData'
import { getCompetitors, type Competitor } from '../lib/stackEngine'

const marketColors: Record<string, string> = {
  leader: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  challenger: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  niche: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  newcomer: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
}

function CompetitorCard({ c, expanded, onToggle }: { c: Competitor; expanded: boolean; onToggle: () => void }) {
  return (
    <div className="glass rounded-xl overflow-hidden transition-all duration-300">
      <button type="button" onClick={onToggle} className="w-full p-4 text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-100">{c.name}</span>
              <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium capitalize ${marketColors[c.marketShare]}`}>{c.marketShare}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{c.description}</p>
            <div className="mt-1.5 text-[10px] font-mono text-slate-500">{c.pricing}</div>
          </div>
          <span className={`text-xs text-slate-500 transition-transform ${expanded ? 'rotate-180' : ''}`}>&#9662;</span>
        </div>
      </button>
      {expanded && (
        <div className="border-t border-slate-800/60 px-4 py-3 space-y-2 animate-content-fade">
          <div className="grid gap-2 md:grid-cols-2">
            <div>
              <div className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">Strengths</div>
              <ul className="mt-1 space-y-0.5">{c.strengths.map((s) => <li key={s} className="text-[11px] text-slate-300 flex gap-1"><span className="text-emerald-500">+</span>{s}</li>)}</ul>
            </div>
            <div>
              <div className="text-[9px] font-bold uppercase tracking-widest text-rose-400">Weaknesses</div>
              <ul className="mt-1 space-y-0.5">{c.weaknesses.map((w) => <li key={w} className="text-[11px] text-slate-300 flex gap-1"><span className="text-rose-500">-</span>{w}</li>)}</ul>
            </div>
          </div>
          <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-3 py-2">
            <div className="text-[9px] font-bold uppercase tracking-widest text-indigo-400">Strategy</div>
            <p className="mt-0.5 text-[11px] text-indigo-200/80">{c.suggestion}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function CompetitorAnalysis({ category }: { category: StartupCategory }) {
  const competitors = getCompetitors(category)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      <div className="glass rounded-xl p-4 mb-4">
        <h3 className="text-sm font-semibold text-slate-100">Competitive Landscape</h3>
        <p className="mt-1 text-xs text-slate-400">Analyze your competitors' strengths and weaknesses to find your edge.</p>
      </div>
      {competitors.map((c) => (
        <CompetitorCard
          key={c.name}
          c={c}
          expanded={expandedId === c.name}
          onToggle={() => setExpandedId(expandedId === c.name ? null : c.name)}
        />
      ))}
    </div>
  )
}

import { useMemo } from 'react'
import type { IdeaInput } from '../lib/stackEngine'
import { validateIdea, analyzePivotOptions, type PivotSuggestion } from '../lib/stackEngine'

const typeColors: Record<string, string> = {
  keep: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
  rebuild: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  pivot: 'border-rose-500/30 bg-rose-500/10 text-rose-200',
}

const typeIcons: Record<string, string> = { keep: '✓', rebuild: '↻', pivot: '▶' }

const impactColors: Record<string, string> = { high: 'text-rose-300', medium: 'text-amber-300', low: 'text-sky-300' }

const effortColors: Record<string, string> = { low: 'text-emerald-300', medium: 'text-amber-300', high: 'text-rose-300' }

function PivotCard({ suggestion }: { suggestion: PivotSuggestion }) {
  return (
    <div className={`glass rounded-xl p-4 border-l-4 ${
      suggestion.type === 'keep' ? 'border-l-emerald-500' :
      suggestion.type === 'rebuild' ? 'border-l-amber-500' : 'border-l-rose-500'
    }`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${typeColors[suggestion.type]}`}>
              {typeIcons[suggestion.type]} {suggestion.type}
            </span>
            <span className="text-sm font-medium text-slate-100">{suggestion.area}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{suggestion.reason}</p>
          <div className="mt-2 flex gap-3 text-[10px]">
            <span>Impact: <span className={`font-semibold ${impactColors[suggestion.impact]}`}>{suggestion.impact}</span></span>
            <span>Effort: <span className={`font-semibold ${effortColors[suggestion.effort]}`}>{suggestion.effort}</span></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PivotMode({ input }: { input: IdeaInput }) {
  const suggestions = useMemo(() => {
    const validation = validateIdea(input)
    return analyzePivotOptions(input, validation)
  }, [input])

  const keeps = suggestions.filter((s) => s.type === 'keep')
  const rebuilds = suggestions.filter((s) => s.type === 'rebuild')
  const pivots = suggestions.filter((s) => s.type === 'pivot')

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-3 grid-cols-3">
        <div className="glass rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-emerald-300">{keeps.length}</div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Keep</div>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-amber-300">{rebuilds.length}</div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Rebuild</div>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-rose-300">{pivots.length}</div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Pivot</div>
        </div>
      </div>

      {/* Keep */}
      {keeps.length > 0 && (
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400">Keep These</div>
          <div className="space-y-2">{keeps.map((s) => <PivotCard key={s.id} suggestion={s} />)}</div>
        </div>
      )}

      {/* Rebuild */}
      {rebuilds.length > 0 && (
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-amber-400">Consider Rebuilding</div>
          <div className="space-y-2">{rebuilds.map((s) => <PivotCard key={s.id} suggestion={s} />)}</div>
        </div>
      )}

      {/* Pivot */}
      {pivots.length > 0 && (
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-rose-400">Potential Pivots</div>
          <div className="space-y-2">{pivots.map((s) => <PivotCard key={s.id} suggestion={s} />)}</div>
        </div>
      )}

      {/* Advice */}
      <div className="glass rounded-xl p-4">
        <div className="text-sm font-semibold text-slate-100">Pivot Decision Framework</div>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          Use this analysis as one input among many. Talk to customers, check your runway, and assess your team's energy before making big changes.
          The best pivots are usually small adjustments that double down on what's already working.
        </p>
      </div>
    </div>
  )
}

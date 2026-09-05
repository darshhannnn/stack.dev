import { useState } from 'react'
import { getLegalChecklist, type LegalItem } from '../lib/stackEngine'

const priorityColors: Record<string, string> = {
  mandatory: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  recommended: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  optional: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
}

export function LegalChecklist() {
  const items = getLegalChecklist()
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<'all' | 'mandatory' | 'recommended' | 'optional'>('all')

  const filtered = filter === 'all' ? items : items.filter((i) => i.priority === filter)
  const completedCount = items.filter((i) => checked.has(i.id)).length

  function toggle(id: string) {
    const next = new Set(checked)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setChecked(next)
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Compliance Progress</div>
            <div className="mt-1 text-2xl font-bold text-slate-100">{completedCount}/{items.length}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Mandatory</div>
            <div className="mt-1 text-lg font-bold text-rose-300">
              {items.filter((i) => i.priority === 'mandatory' && checked.has(i.id)).length}/{items.filter((i) => i.priority === 'mandatory').length}
            </div>
          </div>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-slate-800/60 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500" style={{ width: `${(completedCount / items.length) * 100}%` }} />
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-1.5">
        {(['all', 'mandatory', 'recommended', 'optional'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium capitalize transition-all ${
              filter === f ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200' : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="space-y-2">
        {filtered.map((item) => {
          const isDone = checked.has(item.id)
          return (
            <div
              key={item.id}
              onClick={() => toggle(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(item.id) } }}
              className={`glass rounded-xl p-4 cursor-pointer transition-all ${isDone ? 'border-emerald-500/25' : 'hover:border-slate-700'}`}
            >
              <div className="flex items-start gap-3">
                <span className={`custom-checkbox mt-0.5 ${isDone ? 'checked' : 'unchecked'}`}>
                  {isDone && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-sm font-medium ${isDone ? 'text-slate-500 line-through' : 'text-slate-100'}`}>{item.title}</span>
                    <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium capitalize ${priorityColors[item.priority]}`}>{item.priority}</span>
                    <span className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">{item.category}</span>
                  </div>
                  <p className={`mt-1 text-xs leading-relaxed ${isDone ? 'text-slate-600' : 'text-slate-400'}`}>{item.description}</p>
                  <div className="mt-1.5 flex flex-wrap gap-3 text-[10px] text-slate-500">
                    <span>⏰ {item.deadline}</span>
                    <span>💰 {item.cost}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

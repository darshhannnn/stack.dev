import { useMemo } from 'react'
import type { IdeaInput } from '../lib/stackEngine'
import { calculateFundingScore } from '../lib/stackEngine'

export function FundingScore({ input }: { input: IdeaInput }) {
  const score = useMemo(() => calculateFundingScore(input), [input])

  return (
    <div className="space-y-4">
      {/* Overall */}
      <div className="glass rounded-xl p-5 text-center">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Overall Funding Readiness</div>
        <div className="mt-2 text-5xl font-extrabold text-slate-100">{score.overall}<span className="text-lg text-slate-500">/10</span></div>
        <div className="mt-2 h-2 w-full max-w-xs mx-auto rounded-full bg-slate-800/60 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${score.overall * 10}%` }} />
        </div>
      </div>

      {/* Dimensions */}
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Dimension Breakdown</div>
        <div className="space-y-3">
          {score.dimensions.map((d) => (
            <div key={d.name}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-200">{d.name}</span>
                <span className="font-mono text-slate-300">{d.score}/{d.maxScore}</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-slate-800/60 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    d.score >= 8 ? 'bg-emerald-500' : d.score >= 6 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${(d.score / d.maxScore) * 100}%` }}
                />
              </div>
              <p className="mt-0.5 text-[10px] text-slate-500">{d.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Improvements */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="glass rounded-xl p-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Strengths</div>
          <ul className="mt-2 space-y-1">
            {score.strengths.map((s) => <li key={s} className="flex gap-1.5 text-xs text-slate-300"><span className="text-emerald-500">+</span>{s}</li>)}
          </ul>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Improvements Needed</div>
          <ul className="mt-2 space-y-1">
            {score.improvements.map((i) => <li key={i} className="flex gap-1.5 text-xs text-slate-300"><span className="text-amber-500">!</span>{i}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

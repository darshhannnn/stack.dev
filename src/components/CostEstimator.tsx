import { useMemo } from 'react'
import type { StartupCategory, UserScale } from '../techStackData'
import { estimateCosts } from '../lib/stackEngine'
import type { IdeaInput } from '../lib/stackEngine'

const INR_TO_USD = 83.5
function formatINR(n: number) { return '₹' + n.toLocaleString('en-IN') }
function formatUSD(n: number) { return '$' + n.toLocaleString() }

export function CostEstimator({ input }: { input: IdeaInput }) {
  const costs = useMemo(() => estimateCosts(input), [input])

  return (
    <div className="space-y-4">
      {/* Hero cost */}
      <div className="glass rounded-xl p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Monthly Estimate</div>
            <div className="mt-1 text-3xl font-extrabold text-slate-100">{formatINR(costs.totalMonthlyINR)}<span className="ml-1.5 text-base font-normal text-slate-500">/mo</span></div>
            <div className="mt-0.5 text-xs text-slate-500">{formatUSD(costs.totalMonthlyUSD)} · {input.users} users</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Year 1</div>
            <div className="mt-1 text-xl font-bold text-slate-200">{formatINR(costs.totalAnnualINR)}</div>
            <div className="text-xs text-slate-500">{formatUSD(costs.totalAnnualUSD)}</div>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Cost Breakdown</div>
        <div className="space-y-3">
          {costs.breakdowns.map((b) => (
            <div key={b.category}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-200">{b.category}</span>
                <span className="font-mono text-slate-300">{formatINR(b.monthly)}</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-slate-800/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${costs.totalMonthlyUSD > 0 ? (b.monthly / costs.totalMonthlyUSD) * 100 : 0}%` }}
                />
              </div>
              <div className="mt-1 space-y-0.5">
                {b.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{item.name}{item.note ? <span className="text-slate-600"> ({item.note})</span> : ''}</span>
                    <span className="font-mono">{formatINR(item.cost)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Cost at Scale</div>
        <div className="grid grid-cols-4 gap-2">
          {costs.milestones.map((m) => (
            <div key={m.users} className={`rounded-lg border p-2.5 text-center transition-all ${
              m.users === input.users ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-slate-800/60 bg-slate-950/30'
            }`}>
              <div className="text-xs font-bold text-slate-200">{m.users}</div>
              <div className="mt-1 text-sm font-bold text-slate-100">{formatINR(m.monthlyINR)}</div>
              <div className="text-[9px] text-slate-600">{formatUSD(m.monthlyUSD)}/mo</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-300">
        <span>INR conversion at ₹{INR_TO_USD}/USD. Actual costs may vary by 15-25%.</span>
      </div>
    </div>
  )
}

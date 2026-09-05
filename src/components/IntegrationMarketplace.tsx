import { useState } from 'react'
import type { StartupCategory } from '../techStackData'
import { getIntegrations, type Integration } from '../lib/stackEngine'

function IntegrationCard({ integration }: { integration: Integration }) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(integration.snippet.code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <button type="button" onClick={() => setExpanded(!expanded)} className="w-full p-4 text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-100">{integration.name}</span>
              <span className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">{integration.provider}</span>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[9px] text-indigo-200">{integration.category}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{integration.description}</p>
          </div>
          <span className={`text-xs text-slate-500 transition-transform ${expanded ? 'rotate-180' : ''}`}>&#9662;</span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-800/60 px-4 py-3 space-y-3 animate-content-fade">
          {/* Code */}
          <div className="relative bg-slate-950/80 rounded-lg p-3 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] uppercase tracking-wider text-slate-500">{integration.snippet.language}</span>
              <button type="button" onClick={handleCopy} className="rounded border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-[10px] text-slate-400 transition hover:border-indigo-500/60 hover:text-indigo-200">
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre className="whitespace-pre">{integration.snippet.code}</pre>
          </div>

          {/* Dependencies & Setup */}
          <div className="grid gap-3 md:grid-cols-2">
            {integration.snippet.dependencies.length > 0 && (
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Dependencies</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {integration.snippet.dependencies.map((d) => (
                    <span key={d} className="rounded-full border border-slate-700/60 bg-slate-900/40 px-2 py-0.5 text-[10px] text-slate-300">{d}</span>
                  ))}
                </div>
              </div>
            )}
            {integration.snippet.setupSteps.length > 0 && (
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Setup Steps</div>
                <ol className="mt-1 space-y-0.5">
                  {integration.snippet.setupSteps.map((s, i) => <li key={s} className="text-[10px] text-slate-400">{i + 1}. {s}</li>)}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function IntegrationMarketplace({ category }: { category: StartupCategory }) {
  const integrations = getIntegrations(category)
  const [filter, setFilter] = useState<string>('all')
  const categories = ['all', ...new Set(integrations.map((i) => i.category))]
  const filtered = filter === 'all' ? integrations : integrations.filter((i) => i.category === filter)

  return (
    <div className="space-y-4">
      <div className="glass rounded-xl p-4 mb-2">
        <h3 className="text-sm font-semibold text-slate-100">Integration Marketplace</h3>
        <p className="mt-1 text-xs text-slate-400">Ready-to-use integration snippets for your stack.</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => setFilter(c)} className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium capitalize transition-all ${
            filter === c ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200' : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600'
          }`}>{c}</button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.map((i) => <IntegrationCard key={i.id} integration={i} />)}
      </div>

      {filtered.length === 0 && (
        <div className="glass rounded-xl p-8 text-center">
          <div className="text-3xl">📦</div>
          <div className="mt-2 text-sm text-slate-400">No integrations in this category yet.</div>
        </div>
      )}
    </div>
  )
}

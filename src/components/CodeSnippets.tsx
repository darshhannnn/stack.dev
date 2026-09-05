import { useState } from 'react'
import type { StartupCategory } from '../techStackData'
import { getCodeSnippets, type CodeSnippet } from '../lib/stackEngine'

function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(snippet.code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const lines = snippet.code.split('\n')
  const displayCode = expanded ? snippet.code : lines.slice(0, 8).join('\n')

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800/60 px-4 py-2.5">
        <div>
          <div className="text-sm font-medium text-slate-100">{snippet.title}</div>
          <div className="text-[10px] text-slate-500">{snippet.description}</div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">{snippet.language}</span>
          <button type="button" onClick={handleCopy} className="rounded-md border border-slate-700/80 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-400 transition hover:border-indigo-500/60 hover:text-indigo-200">
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="relative bg-slate-950/80 p-3 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
        <pre className="whitespace-pre">{displayCode}</pre>
        {lines.length > 8 && !expanded && (
          <button type="button" onClick={() => setExpanded(true)} className="mt-2 text-[10px] text-indigo-300 hover:text-indigo-200">
            Show all {lines.length} lines...
          </button>
        )}
      </div>
      {snippet.setupSteps.length > 0 && (
        <div className="border-t border-slate-800/60 px-4 py-2.5">
          <div className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Setup</div>
          <ol className="mt-1 space-y-0.5">
            {snippet.setupSteps.map((s, i) => <li key={s} className="text-[10px] text-slate-400">{i + 1}. {s}</li>)}
          </ol>
        </div>
      )}
    </div>
  )
}

export function CodeSnippets({ category }: { category: StartupCategory }) {
  const snippets = getCodeSnippets(category)
  const [filter, setFilter] = useState<string>('all')
  const categories = ['all', ...new Set(snippets.map((s) => s.category))]
  const filtered = filter === 'all' ? snippets : snippets.filter((s) => s.category === filter)

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => setFilter(c)} className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium capitalize transition-all ${
            filter === c ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200' : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600'
          }`}>{c}</button>
        ))}
      </div>

      {/* Snippets */}
      <div className="space-y-3">
        {filtered.map((s) => <CodeBlock key={s.id} snippet={s} />)}
      </div>

      {/* Download all */}
      <div className="glass rounded-xl p-4 text-center">
        <p className="text-xs text-slate-400">Download all snippets as a ZIP file</p>
        <button type="button" onClick={() => {
          const blob = new Blob([filtered.map((s) => `// ${s.title}\n// ${s.description}\n\n${s.code}`).join('\n\n// ---\n\n')], { type: 'text/plain' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url; a.download = 'stackdev-snippets.txt'; a.click()
          URL.revokeObjectURL(url)
        }} className="mt-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 px-4 py-1.5 text-xs font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-400 hover:to-purple-500">Download Snippets</button>
      </div>
    </div>
  )
}

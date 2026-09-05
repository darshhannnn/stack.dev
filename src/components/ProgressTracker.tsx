import { useState, useEffect, useRef } from 'react'
import { loadProgress, addProgressEntry, deleteProgressEntry, exportProgress, type ProgressEntry } from '../lib/stackEngine'

const categoryIcons: Record<string, string> = { milestone: '🏁', blocker: '🚧', update: '📝', launch: '🚀' }
const categoryColors: Record<string, string> = {
  milestone: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
  blocker: 'border-rose-500/30 bg-rose-500/10 text-rose-200',
  update: 'border-sky-500/30 bg-sky-500/10 text-sky-200',
  launch: 'border-purple-500/30 bg-purple-500/10 text-purple-200',
}

export function ProgressTracker() {
  const [entries, setEntries] = useState<ProgressEntry[]>([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<ProgressEntry['category']>('update')
  const [tags, setTags] = useState('')
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setEntries(loadProgress()) }, [])

  function handleAdd() {
    if (!title.trim()) return
    const newEntries = addProgressEntry({
      title: title.trim(),
      description: description.trim(),
      category,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
    })
    setEntries(newEntries)
    setTitle('')
    setDescription('')
    setTags('')
    setShowForm(false)
  }

  function handleDelete(id: string) {
    setEntries(deleteProgressEntry(id))
  }

  function handleExport() {
    const md = exportProgress(entries)
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'startup-progress.md'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">Startup Progress Tracker</h3>
          <p className="text-xs text-slate-400">{entries.length} entries · Saved locally</p>
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={handleExport} className="rounded-lg border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-300 transition hover:border-indigo-500/60 hover:text-indigo-200">Export</button>
          <button type="button" onClick={() => { setShowForm(!showForm); setTimeout(() => titleRef.current?.focus(), 100) }} className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-400 hover:to-purple-500">+ Add Entry</button>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="glass rounded-xl p-4 space-y-3 animate-content-fade">
          <input ref={titleRef} type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded-lg border border-slate-800/80 bg-slate-950/50 px-3 py-2 text-sm text-slate-100 placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={2} className="w-full rounded-lg border border-slate-800/80 bg-slate-950/50 px-3 py-2 text-sm text-slate-100 placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none" />
          <div className="flex flex-wrap gap-1.5">
            {(['milestone', 'blocker', 'update', 'launch'] as const).map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)} className={`rounded-lg border px-2.5 py-1 text-[10px] font-medium capitalize transition-all ${
                category === c ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200' : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
              }`}>{c}</button>
            ))}
          </div>
          <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma-separated)" className="w-full rounded-lg border border-slate-800/80 bg-slate-950/50 px-3 py-2 text-sm text-slate-100 placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          <div className="flex gap-2">
            <button type="button" onClick={handleAdd} disabled={!title.trim()} className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 px-4 py-1.5 text-xs font-medium text-white transition hover:from-indigo-400 hover:to-purple-500 disabled:opacity-40">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-1.5 text-xs text-slate-300 transition hover:border-slate-600">Cancel</button>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="relative ml-3 border-l-2 border-slate-800/60 pl-6 space-y-4">
        {entries.map((entry) => {
          const date = new Date(entry.date)
          return (
            <div key={entry.id} className="relative animate-content-fade">
              {/* Dot */}
              <div className={`absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-950 text-[10px] ${categoryColors[entry.category]}`}>
                {categoryIcons[entry.category]}
              </div>

              <div className="glass rounded-xl p-3.5 group">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-slate-100">{entry.title}</span>
                      <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium capitalize ${categoryColors[entry.category]}`}>{entry.category}</span>
                    </div>
                    {entry.description && <p className="mt-1 text-xs text-slate-400">{entry.description}</p>}
                    {entry.tags.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {entry.tags.map((t) => <span key={t} className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">#{t}</span>)}
                      </div>
                    )}
                    <div className="mt-1 text-[10px] text-slate-600">{date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                  <button type="button" onClick={() => handleDelete(entry.id)} className="shrink-0 rounded-md border border-transparent px-1.5 py-0.5 text-[10px] text-slate-600 opacity-0 transition-all hover:border-rose-500/40 hover:text-rose-300 group-hover:opacity-100">✕</button>
                </div>
              </div>
            </div>
          )
        })}
        {entries.length === 0 && (
          <div className="glass rounded-xl p-8 text-center">
            <div className="text-3xl">📝</div>
            <div className="mt-2 text-sm text-slate-400">No progress entries yet. Start tracking!</div>
          </div>
        )}
      </div>
    </div>
  )
}

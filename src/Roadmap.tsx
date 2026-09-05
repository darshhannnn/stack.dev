import { useEffect, useMemo, useState } from 'react'
import {
  getRoadmap,
  getRoadmapStats,
  RoadmapTask,
  RoadmapTemplate,
  TaskPriority,
  TaskTag,
} from './roadmapData'
import { StartupCategory } from './techStackData'
import { useRoadmapData } from './hooks/useRoadmapData'

const priorityColors: Record<TaskPriority, string> = {
  'Must-have': 'border-rose-500/30 bg-rose-500/10 text-rose-200',
  'Nice-to-have': 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  Polish: 'border-sky-500/30 bg-sky-500/10 text-sky-200',
}

const priorityBarColors: Record<TaskPriority, string> = {
  'Must-have': 'bg-rose-500',
  'Nice-to-have': 'bg-amber-500',
  Polish: 'bg-sky-500',
}

const tagColors: Record<TaskTag, string> = {
  setup: 'bg-slate-700/50 text-slate-300',
  auth: 'bg-purple-500/15 text-purple-300',
  database: 'bg-emerald-500/15 text-emerald-300',
  ui: 'bg-pink-500/15 text-pink-300',
  api: 'bg-cyan-500/15 text-cyan-300',
  ai: 'bg-indigo-500/15 text-indigo-300',
  payment: 'bg-amber-500/15 text-amber-300',
  testing: 'bg-blue-500/15 text-blue-300',
  deployment: 'bg-orange-500/15 text-orange-300',
  analytics: 'bg-violet-500/15 text-violet-300',
  docs: 'bg-slate-600/50 text-slate-300',
}

function ProgressBar({
  completed,
  total,
  shimmer = false,
}: {
  completed: number
  total: number
  shimmer?: boolean
}) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-800/60">
      <div
        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
      {shimmer && pct > 0 && pct < 100 ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full shimmer-bar" />
      ) : null}
    </div>
  )
}

function TaskRow({
  task,
  isDone,
  onToggle,
}: {
  task: RoadmapTask
  isDone: boolean
  onToggle: () => void
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          onToggle()
        }
      }}
      className={[
        'group flex items-start gap-3 rounded-lg border p-3 transition-all duration-250 ease-out cursor-pointer select-none',
        isDone
          ? 'border-emerald-500/25 bg-emerald-500/5'
          : 'border-slate-800/70 bg-slate-950/40 hover:border-slate-700/80 hover:bg-slate-900/40 hover:translate-x-0.5 hover:shadow-md hover:shadow-slate-900/30',
      ].join(' ')}
    >
      {/* Custom animated checkbox */}
      <span
        className={`custom-checkbox mt-0.5 ${isDone ? 'checked' : 'unchecked'}`}
        aria-hidden="true"
      >
        {isDone && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              'text-sm font-medium transition-all duration-200',
              isDone ? 'text-slate-500 line-through' : 'text-slate-100',
            ].join(' ')}
          >
            {task.title}
          </span>
          <span
            className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold tracking-wide ${priorityColors[task.priority]}`}
          >
            {task.priority}
          </span>
          <span className="text-[10px] text-slate-500">⏱ {task.hours}h</span>
        </div>
        <p
          className={[
            'mt-1 text-xs leading-relaxed',
            isDone ? 'text-slate-600' : 'text-slate-400',
          ].join(' ')}
        >
          {task.description}
        </p>
        {task.tags.length > 0 ? (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {task.tags.map((t) => (
              <span
                key={t}
                className={`rounded px-1.5 py-0.5 text-[9px] font-medium tracking-wide ${tagColors[t]}`}
              >
                #{t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function WeekCard({
  week,
  completed,
  onToggle,
}: {
  week: RoadmapTemplate['weeks'][0]
  completed: Set<string>
  onToggle: (id: string) => void
}) {
  const weekTasks = week.tasks.length
  const weekDone = week.tasks.filter((t) => completed.has(t.id)).length
  const weekHours = week.tasks.reduce((s, t) => s + t.hours, 0)
  const weekHoursDone = week.tasks
    .filter((t) => completed.has(t.id))
    .reduce((s, t) => s + t.hours, 0)
  const isComplete = weekDone === weekTasks && weekTasks > 0

  return (
    <div
      className={[
        'glass relative h-full rounded-xl p-4 transition-all duration-300',
        isComplete
          ? 'border-emerald-500/30 shadow-lg shadow-emerald-500/5'
          : '',
      ].join(' ')}
    >
      {isComplete ? (
        <div className="pointer-events-none absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-xs shadow-lg shadow-emerald-500/40">
          ✓
        </div>
      ) : null}

      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-purple-500/30 text-xs font-bold text-indigo-200 ring-1 ring-indigo-500/30">
              W{week.week}
            </span>
            <h4 className="text-sm font-semibold text-slate-100">
              {week.title}
            </h4>
          </div>
          <p className="mt-1 text-xs text-slate-400">{week.goal}</p>
        </div>
        <div className="text-right text-[10px]">
          <div
            className={[
              'font-semibold',
              isComplete ? 'text-emerald-300' : 'text-slate-300',
            ].join(' ')}
          >
            {weekDone}/{weekTasks}
          </div>
          <div className="text-slate-500">{weekHoursDone}/{weekHours}h</div>
        </div>
      </div>

      <div className="mb-3">
        <ProgressBar
          completed={weekDone}
          total={weekTasks}
          shimmer={weekDone > 0 && weekDone < weekTasks}
        />
      </div>

      <div className="space-y-2">
        {week.tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            isDone={completed.has(task.id)}
            onToggle={() => onToggle(task.id)}
          />
        ))}
      </div>
    </div>
  )
}

function exportToMarkdown(
  roadmap: RoadmapTemplate,
  category: StartupCategory,
  stats: ReturnType<typeof getRoadmapStats>,
) {
  const lines: string[] = []
  lines.push(`# MVP Roadmap — ${category}`)
  lines.push('')
  lines.push(
    `**Duration:** ${roadmap.duration} weeks · **Total:** ${stats.totalHours}h · **Tasks:** ${stats.totalTasks} (${stats.mustHave} must-have, ${stats.nice} nice, ${stats.polish} polish)`,
  )
  lines.push('')
  lines.push('---')
  lines.push('')
  for (const week of roadmap.weeks) {
    lines.push(`## Week ${week.week}: ${week.title}`)
    lines.push('')
    lines.push(`> ${week.goal}`)
    lines.push('')
    for (const task of week.tasks) {
      const checks = [
        task.priority,
        `${task.hours}h`,
        task.tags.map((t) => `#${t}`).join(' '),
      ].join(' · ')
      lines.push(`- [ ] **${task.title}** — _${task.description}_`)
      lines.push(`  - ${checks}`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

/** Inline confirm bar — replaces browser confirm() */
function InlineConfirm({
  message,
  onConfirm,
  onCancel,
}: {
  message: string
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <div className="animate-toast-in flex items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 mb-4">
      <span className="text-[11px] text-rose-200">{message}</span>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-rose-500/80 px-2 py-0.5 text-[10px] font-medium text-white transition hover:bg-rose-500"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-[10px] text-slate-300 transition hover:border-slate-600"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export function Roadmap({ category }: { category: StartupCategory }) {
  const roadmap = useMemo(() => getRoadmap(category), [category])
  const stats = useMemo(() => getRoadmapStats(roadmap), [roadmap])

  const { completed, toggle, reset: resetCompleted, dbLoading } = useRoadmapData(category)
  const [filter, setFilter] = useState<TaskPriority | 'all'>('all')
  const [showExport, setShowExport] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  function resetProgress() {
    resetCompleted()
    setConfirmReset(false)
  }

  function downloadMarkdown() {
    const md = exportToMarkdown(roadmap, category, stats)
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mvp-roadmap-${category.toLowerCase().replace(/\s+/g, '-')}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setShowExport(false)
  }

  function copyMarkdown() {
    const md = exportToMarkdown(roadmap, category, stats)
    navigator.clipboard.writeText(md).then(() => {
      setShowExport(false)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2500)
    })
  }

  const totalCompletedHours = roadmap.weeks.reduce(
    (sum, week) =>
      sum +
      week.tasks
        .filter((t) => completed.has(t.id))
        .reduce((s, t) => s + t.hours, 0),
    0,
  )

  const overallPct =
    stats.totalTasks === 0 ? 0 : Math.round((completed.size / stats.totalTasks) * 100)

  // Pre-filter weeks so we know if any match before rendering
  const filteredWeeks = roadmap.weeks
    .map((week) => ({
      week,
      tasks:
        filter === 'all'
          ? week.tasks
          : week.tasks.filter((t) => t.priority === filter),
    }))
    .filter((w) => w.tasks.length > 0)

  return (
    <section className="glass rounded-2xl p-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">
            MVP Roadmap Generator
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Week-by-week plan for{' '}
            <span className="font-medium text-indigo-300">{category}</span>.
            Progress saves automatically.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowExport((v) => !v)}
            className="rounded-lg border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-300 transition-all duration-200 hover:-translate-y-px hover:border-indigo-500/60 hover:text-indigo-200 hover:scale-105 hover:shadow-lg hover:shadow-slate-900/20"
          >
            📤 Export
          </button>
          <button
            type="button"
            onClick={() => setConfirmReset((v) => !v)}
            className={[
              'rounded-lg border px-3 py-1.5 text-xs transition-all duration-200 hover:-translate-y-px hover:scale-105 hover:shadow-lg hover:shadow-slate-900/20',
              confirmReset
                ? 'border-rose-500/60 bg-rose-500/10 text-rose-300'
                : 'border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-rose-500/60 hover:text-rose-200',
            ].join(' ')}
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Inline confirm for reset */}
      {confirmReset ? (
        <InlineConfirm
          message="Reset all progress for this roadmap? This cannot be undone."
          onConfirm={resetProgress}
          onCancel={() => setConfirmReset(false)}
        />
      ) : null}

      {/* Copy success toast */}
      {copySuccess ? (
        <div className="animate-toast-in mb-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2">
          <span className="text-emerald-400">✓</span>
          <span className="text-[11px] text-emerald-200">Roadmap copied to clipboard!</span>
        </div>
      ) : null}

      {/* Stats grid */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Duration
          </div>
          <div className="mt-1 text-2xl font-bold tracking-tight text-slate-100">
            {roadmap.duration}
            <span className="ml-1 text-xs font-normal text-slate-400">
              weeks
            </span>
          </div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Total Hours
          </div>
          <div className="mt-1 text-2xl font-bold tracking-tight text-slate-100">
            {stats.totalHours}
            <span className="ml-1 text-xs font-normal text-slate-400">h</span>
          </div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Tasks
          </div>
          <div className="mt-1 text-2xl font-bold tracking-tight text-slate-100">
            {stats.totalTasks}
          </div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Progress
          </div>
          <div className="mt-1 text-2xl font-bold tracking-tight text-emerald-300">
            {overallPct}
            <span className="ml-0.5 text-base">%</span>
          </div>
        </div>
      </div>

      {/* Priority breakdown bar */}
      <div className="mb-4">
        <div className="mb-2 flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800/60">
          {stats.totalTasks > 0 ? (
            <>
              <div
                className={`${priorityBarColors['Must-have']} transition-all duration-500`}
                style={{ width: `${(stats.mustHave / stats.totalTasks) * 100}%` }}
              />
              <div
                className={`${priorityBarColors['Nice-to-have']} transition-all duration-500`}
                style={{ width: `${(stats.nice / stats.totalTasks) * 100}%` }}
              />
              <div
                className={`${priorityBarColors['Polish']} transition-all duration-500`}
                style={{ width: `${(stats.polish / stats.totalTasks) * 100}%` }}
              />
            </>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-rose-500" /> Must-have (
              {stats.mustHave})
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> Nice-to-have (
              {stats.nice})
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-sky-500" /> Polish (
              {stats.polish})
            </span>
          </div>
          <div className="font-mono text-slate-500">
            {totalCompletedHours}h / {stats.totalHours}h
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Filter
        </span>
        {(
          [
            { v: 'all', l: 'All' },
            { v: 'Must-have', l: 'Must-have' },
            { v: 'Nice-to-have', l: 'Nice-to-have' },
            { v: 'Polish', l: 'Polish' },
          ] as const
        ).map((f) => (
          <button
            key={f.v}
            type="button"
            onClick={() => setFilter(f.v)}
            className={[
              'rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-all duration-200 ease-out',
              filter === f.v
                ? 'border-indigo-500/60 bg-indigo-500/15 text-indigo-200 shadow-lg shadow-indigo-500/10 scale-105'
                : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200 hover:scale-105 hover:shadow-lg hover:shadow-slate-900/20',
            ].join(' ')}
          >
            {f.l}
          </button>
        ))}
      </div>

      {/* Export menu */}
      {showExport ? (
        <div className="glass mb-5 flex flex-wrap items-center gap-2 rounded-xl border-indigo-500/30 p-3 animate-content-fade">
          <span className="text-xs text-slate-300">Export roadmap:</span>
          <button
            type="button"
            onClick={downloadMarkdown}
            className="rounded-md bg-gradient-to-br from-indigo-500 to-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-400 hover:to-indigo-500"
          >
            ⬇ Download .md
          </button>
          <button
            type="button"
            onClick={copyMarkdown}
            className="rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1 text-[11px] text-indigo-200 transition hover:bg-indigo-500/20"
          >
            📋 Copy to clipboard
          </button>
        </div>
      ) : null}

      {/* Week grid — key on filter to trigger re-animation */}
      {filteredWeeks.length === 0 ? (
        <div className="glass animate-content-fade rounded-xl p-8 text-center">
          <div className="mx-auto mb-2 text-3xl">🔍</div>
          <div className="text-sm text-slate-400">
            No tasks match this filter for the current roadmap.
          </div>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-200 transition hover:bg-indigo-500/20"
          >
            Show all tasks
          </button>
        </div>
      ) : (
        <div
          key={filter}
          className="stagger-children grid gap-4 lg:grid-cols-2"
        >
          {filteredWeeks.map(({ week, tasks }) => (
            <WeekCard
              key={week.week}
              week={{ ...week, tasks }}
              completed={completed}
              onToggle={toggle}
            />
          ))}
        </div>
      )}
    </section>
  )
}

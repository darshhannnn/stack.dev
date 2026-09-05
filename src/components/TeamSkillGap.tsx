import { useState, useMemo } from 'react'
import type { StartupCategory } from '../techStackData'
import { analyzeSkillGaps, type SkillGap } from '../lib/stackEngine'

const ALL_SKILLS = ['React/Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS/Cloud', 'UI/UX Design', 'AI/ML', 'DevOps/CI-CD', 'Security', 'Payment Integration', 'React Native', 'Go (Golang)', 'Redis']

const priorityColors: Record<string, string> = {
  critical: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  important: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'nice-to-have': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
}

const resourceIcons: Record<string, string> = { course: '📚', article: '📄', tool: '🛠️', community: '💬' }

export function TeamSkillGap({ category }: { category: StartupCategory }) {
  const [userSkills, setUserSkills] = useState<Record<string, number>>(
    Object.fromEntries(ALL_SKILLS.map((s) => [s, 0]))
  )

  const gaps = useMemo(() =>
    analyzeSkillGaps(category, Object.entries(userSkills).map(([skill, level]) => ({ skill, level }))),
    [category, userSkills]
  )

  const criticalCount = gaps.filter((g) => g.priority === 'critical').length
  const totalGapScore = gaps.reduce((s, g) => s + g.gap, 0)

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Total Skills</div>
          <div className="mt-1 text-2xl font-bold text-slate-100">{gaps.length}</div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Critical Gaps</div>
          <div className="mt-1 text-2xl font-bold text-rose-300">{criticalCount}</div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Gap Score</div>
          <div className="mt-1 text-2xl font-bold text-amber-300">{totalGapScore}</div>
        </div>
      </div>

      {/* Skill input */}
      <div className="glass rounded-xl p-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Your Team's Skills (0-10)</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {ALL_SKILLS.map((skill) => (
            <div key={skill} className="flex items-center gap-2">
              <span className="w-32 truncate text-[11px] text-slate-300">{skill}</span>
              <input
                type="range"
                min={0}
                max={10}
                value={userSkills[skill]}
                onChange={(e) => setUserSkills({ ...userSkills, [skill]: Number(e.target.value) })}
                className="flex-1 h-1 accent-indigo-500"
              />
              <span className="w-5 text-center text-[10px] font-mono text-slate-400">{userSkills[skill]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gap results */}
      <div className="space-y-2">
        {gaps.filter((g) => g.gap > 0).map((gap) => (
          <div key={gap.skill} className="glass rounded-xl p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-100">{gap.skill}</span>
                  <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium capitalize ${priorityColors[gap.priority]}`}>{gap.priority}</span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                  <span>Required: {gap.required}/10</span>
                  <span>·</span>
                  <span>Current: {gap.current}/10</span>
                  <span>·</span>
                  <span className="text-amber-300">Gap: {gap.gap}</span>
                </div>
              </div>
              <div className="h-1.5 w-16 rounded-full bg-slate-800/60 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${(gap.current / 10) * 100}%` }} />
              </div>
            </div>
            {gap.resources.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {gap.resources.map((r) => (
                  <a
                    key={r.title}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 rounded-md border border-slate-800/60 bg-slate-950/30 px-2 py-1 text-[10px] text-slate-400 transition hover:border-indigo-500/40 hover:text-indigo-200"
                  >
                    <span>{resourceIcons[r.type]}</span>
                    <span>{r.title}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        {gaps.filter((g) => g.gap > 0).length === 0 && (
          <div className="glass rounded-xl p-8 text-center">
            <div className="text-3xl">✅</div>
            <div className="mt-2 text-sm text-slate-400">Your team covers all required skills!</div>
          </div>
        )}
      </div>
    </div>
  )
}

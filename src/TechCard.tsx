import { TechRecommendation, LearningCurve, CostTier } from './techStackData'

const learningCurveColors: Record<LearningCurve, string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Intermediate: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Advanced: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

const costTierColors: Record<CostTier, string> = {
  Free: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Low: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  High: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  Enterprise: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

function Badge({
  label,
  className,
}: {
  label: string
  className: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-wide ${className}`}
    >
      {label}
    </span>
  )
}

export function TechCard({ option }: { option: TechRecommendation }) {
  return (
    <div className="glass glass-hover group relative h-full overflow-hidden rounded-xl p-4 transition-all duration-300 ease-out">
      {/* Subtle hover glow */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/0 via-transparent to-purple-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h4 className="truncate text-sm font-semibold text-slate-100 transition-colors group-hover:text-indigo-200">
                {option.name}
              </h4>
              {option.indiaNote ? (
                <span
                  title="India-specific note available"
                  className="text-sm leading-none"
                >
                  🇮🇳
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              {option.description}
            </p>
          </div>
          {option.url ? (
            <a
              href={option.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-md border border-slate-700/80 bg-slate-900/60 px-1.5 py-1 text-[10px] text-slate-400 transition-all duration-300 ease-out hover:border-indigo-500/60 hover:bg-indigo-500/10 hover:text-indigo-200 hover:scale-110"
            >
              ↗
            </a>
          ) : null}
        </div>

        {/* Badges */}
        <div className="mt-3 flex flex-wrap gap-1">
          <Badge
            label={option.learningCurve}
            className={learningCurveColors[option.learningCurve]}
          />
          <Badge
            label={option.costTier}
            className={costTierColors[option.costTier]}
          />
        </div>

        {/* Cost details */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <div className="rounded-lg border border-slate-800/80 bg-slate-950/40 p-2">
            <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              Free
            </div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-slate-200">
              {option.freeTier}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-slate-950/40 p-2">
            <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              Paid
            </div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-slate-200">
              {option.paidTier}
            </div>
          </div>
        </div>

        {/* Pros / Cons */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-emerald-400">
              ✓ Pros
            </div>
            <ul className="mt-1 space-y-0.5 text-[10.5px] leading-snug text-slate-300">
              {option.pros.map((p) => (
                <li key={p} className="flex gap-1">
                  <span className="text-emerald-500/70">+</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-rose-400">
              ✗ Cons
            </div>
            <ul className="mt-1 space-y-0.5 text-[10.5px] leading-snug text-slate-300">
              {option.cons.map((c) => (
                <li key={c} className="flex gap-1">
                  <span className="text-rose-500/70">−</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* India-specific note */}
        {option.indiaNote ? (
          <div className="mt-3 rounded-lg border border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-amber-500/5 p-2">
            <div className="text-[9px] font-bold uppercase tracking-wider text-orange-300">
              🇮🇳 India
            </div>
            <p className="mt-0.5 text-[10.5px] leading-snug text-orange-100/90">
              {option.indiaNote}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

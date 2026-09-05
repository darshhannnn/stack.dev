import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  getRecommendations,
  type TechCategory,
  type StartupCategory,
  type UserScale,
} from './techStackData'
import { TechCard } from './TechCard'
import { ChatBot } from './ChatBot'
import { Roadmap } from './Roadmap'
import { UserMenu } from './components/UserMenu'
import { AuthModal } from './components/AuthModal'
import { useProjectData } from './hooks/useProjectData'
import { IdeaInputPanel } from './components/IdeaInputPanel'
import { CostEstimator } from './components/CostEstimator'
import { CompetitorAnalysis } from './components/CompetitorAnalysis'
import { TeamSkillGap } from './components/TeamSkillGap'
import { LegalChecklist } from './components/LegalChecklist'
import { FundingScore } from './components/FundingScore'
import { CommunityReviews } from './components/CommunityReviews'
import { CodeSnippets } from './components/CodeSnippets'
import { IntegrationMarketplace } from './components/IntegrationMarketplace'
import { ProgressTracker } from './components/ProgressTracker'
import { PivotMode } from './components/PivotMode'
import { DeploymentGuides } from './components/DeploymentGuides'
import { type IdeaInput } from './lib/stackEngine'

type HostingPreference = 'Cloud Serverless' | 'Self-Hosted / VPS' | 'Managed PaaS'

const COST_MULTIPLIERS = { '1K': 1, '10K': 2.5, '100K': 6, '1M': 15 } as const
const INR_TO_USD = 83.5
const BASE_COST = 50

const CATEGORY_TO_STACK: Record<StartupCategory, { frontend: string; backend: string; database: string; aiLayer: string }> = {
  'AI Agent SaaS': {
    frontend: 'Next.js (TypeScript)',
    backend: 'FastAPI (Python)',
    database: 'PostgreSQL + pgvector',
    aiLayer: 'Local Ollama / vLLM + LangChain',
  },
  'Real-time Analytics Dashboard': {
    frontend: 'React + Tailwind + D3.js',
    backend: 'Go (Golang) / WebSockets',
    database: 'TimescaleDB / Redis',
    aiLayer: 'Lightweight forecasting models',
  },
  'Full-Stack Mobile/Web App': {
    frontend: 'React Native + Next.js',
    backend: 'Node.js (Express)',
    database: 'PostgreSQL',
    aiLayer: 'Managed OpenAI API',
  },
  'High-Throughput API Service': {
    frontend: 'Minimal Vue Dashboard',
    backend: 'Rust / FastAPI',
    database: 'ScyllaDB',
    aiLayer: 'Custom PyTorch pipeline',
  },
}

function formatINR(n: number) { return '₹' + n.toLocaleString('en-IN') }
function formatUSD(n: number) { return '$' + n.toLocaleString() }

function ContentTransition({ id, children }: { id: string; children: React.ReactNode }) {
  return <div key={id} className="animate-content-fade">{children}</div>
}

function useReveal(ref: React.RefObject<Element>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
}

function RevealSection({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref as React.RefObject<Element>)
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const TABS = [
  { id: 'idea', label: 'Idea Input', icon: '💡' },
  { id: 'stack', label: 'Tech Stack', icon: '🏗️' },
  { id: 'cost', label: 'Cost Estimator', icon: '💰' },
  { id: 'roadmap', label: 'Roadmap', icon: '🗺️' },
  { id: 'deploy', label: 'Deploy Guides', icon: '🚀' },
  { id: 'competitors', label: 'Competitors', icon: '🏢' },
  { id: 'team', label: 'Team & Legal', icon: '👥' },
  { id: 'funding', label: 'Funding', icon: '📈' },
  { id: 'code', label: 'Code Snippets', icon: '💻' },
  { id: 'integrations', label: 'Integrations', icon: '🔌' },
  { id: 'progress', label: 'Progress', icon: '📊' },
  { id: 'pivot', label: 'PIVOT Mode', icon: '🔄' },
  { id: 'reviews', label: 'Reviews', icon: '⭐' },
] as const

type TabId = typeof TABS[number]['id']

export default function App() {
  const { category, users, hosting, setCategory, setUsers, setHosting } = useProjectData()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>('idea')

  const multiplier = COST_MULTIPLIERS[users]
  const stack = useMemo(() => CATEGORY_TO_STACK[category], [category])
  const recommendations = useMemo(() => getRecommendations(category, users), [category, users])

  const costPerUser = (BASE_COST * multiplier) / (multiplier * 1000)
  const totalMonthlyINR = Math.round(BASE_COST * multiplier * INR_TO_USD)

  const ideaInput: IdeaInput = useMemo(() => ({
    name: '',
    description: '',
    targetMarket: 'B2B',
    category,
    users,
    monetization: 'subscription',
  }), [category, users])

  return (
    <div className="ambient-bg min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* ── HEADER ── */}
        <header className="mb-8 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl shadow-xl shadow-indigo-500/30">⚡</div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-sm -z-10" />
              </div>
              <div>
                <span className="text-sm font-bold tracking-wide text-slate-200">stack<span className="gradient-text">.dev</span></span>
                <div className="text-[9px] tracking-widest text-slate-500 uppercase">For Indian Founders</div>
              </div>
            </div>
            <UserMenu onSignIn={() => setShowAuthModal(true)} />
          </div>

          <div className="relative mt-6">
            <div className="floating-orb absolute -left-20 -top-10 h-64 w-64 bg-indigo-500/12" style={{ '--orb-dur': '7s', '--orb-delay': '0s' } as React.CSSProperties} />
            <div className="floating-orb absolute -right-10 top-0 h-48 w-48 bg-purple-500/10" style={{ '--orb-dur': '9s', '--orb-delay': '2s' } as React.CSSProperties} />
            <h1 className="relative text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-slate-100">Build your startup's</span>
              <br />
              <span className="gradient-text">perfect stack</span>
              <span className="text-slate-100">.</span>
            </h1>
            <p className="relative mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              Architecture blueprint, cost estimates, competitor analysis, legal compliance, and a week-by-week MVP roadmap — adapted to your category, scale, and India-specific needs.
            </p>
            <div className="relative mt-5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />Live preview
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-900/60 px-2.5 py-1 text-slate-400">No backend required</span>
              <span className="rounded-full border border-slate-700 bg-slate-900/60 px-2.5 py-1 text-slate-400">🇮🇳 India-tuned</span>
            </div>
          </div>
        </header>

        {/* ── PROJECT INPUTS (always visible) ── */}
        <RevealSection>
          <div className="glass-card rounded-2xl p-5 mb-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">Project Settings</h2>
              <span className="rounded-md border border-slate-700 bg-slate-900/60 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 tracking-wider">CONFIG</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {/* Category */}
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Category</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(CATEGORY_TO_STACK) as StartupCategory[]).map((opt) => (
                    <button key={opt} type="button" onClick={() => setCategory(opt)} className={`rounded-lg border px-2.5 py-2 text-[10px] font-medium text-left transition-all duration-200 ${
                      category === opt ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200 scale-[1.02]' : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                    }`}>{opt}</button>
                  ))}
                </div>
              </div>
              {/* Users */}
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Projected Users</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['1K', '10K', '100K', '1M'] as const).map((seg) => (
                    <button key={seg} type="button" onClick={() => setUsers(seg)} className={`rounded-lg border py-2.5 text-center text-[10px] font-medium transition-all duration-200 ${
                      users === seg ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200 scale-[1.04]' : 'border-slate-800/80 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                    }`}>
                      <div className="text-xs font-bold">{seg}</div>
                      <div className="text-[8px] text-slate-600">×{COST_MULTIPLIERS[seg]}</div>
                    </button>
                  ))}
                </div>
              </div>
              {/* Hosting */}
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Hosting</label>
                <div className="space-y-1.5">
                  {(['Cloud Serverless', 'Self-Hosted / VPS', 'Managed PaaS'] as const).map((opt) => (
                    <label key={opt} className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 transition-all duration-200 ${
                      hosting === opt ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-slate-800/80 bg-slate-950/50 hover:border-slate-700'
                    }`}>
                      <input type="radio" name="hosting" value={opt} checked={hosting === opt} onChange={() => setHosting(opt)} className="sr-only" />
                      <div className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        hosting === opt ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600 bg-slate-900'
                      }`}>{hosting === opt && <span className="h-1 w-1 rounded-full bg-white" />}</div>
                      <span className={`text-[11px] ${hosting === opt ? 'font-semibold text-slate-100' : 'text-slate-300'}`}>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* ── LIVE COST STRIP ── */}
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/40 px-4 py-3 text-[11px]">
          <span className="text-slate-500">Estimated:</span>
          <span className="font-semibold text-slate-100">{formatINR(totalMonthlyINR)}/mo</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">{formatUSD(BASE_COST * multiplier)}/mo</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">{formatUSD(costPerUser)} per user</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Year 1: {formatINR(totalMonthlyINR * 12)}</span>
        </div>

        {/* ── TABS ── */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-1 p-1 rounded-xl border border-slate-800/60 bg-slate-950/40 w-fit">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-200 shadow-md shadow-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── TAB CONTENT ── */}
        <ContentTransition id={activeTab}>
          {activeTab === 'idea' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-100 mb-4">Smart Idea Input & Validation</h2>
                <IdeaInputPanel />
              </div>
            </RevealSection>
          )}

          {activeTab === 'stack' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-100">Tech Stack Recommendations</h2>
                    <p className="mt-1 text-sm text-slate-400">Pros, cons, learning curve, cost — with 🇮🇳 India-specific notes.</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/60 bg-slate-950/40 px-3 py-2 text-[11px]">
                    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-indigo-200">{category}</span>
                    <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-purple-200">{users} users</span>
                  </div>
                </div>

                {/* Architecture Blueprint */}
                <div className="mb-6">
                  <div className="mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />Architecture Blueprint
                  </div>
                  <div className="stagger-children grid gap-2 sm:grid-cols-2">
                    {[
                      { label: 'Frontend', value: stack.frontend, icon: '🖥️', color: 'from-blue-500/10 to-cyan-500/5' },
                      { label: 'Backend', value: stack.backend, icon: '⚙️', color: 'from-violet-500/10 to-purple-500/5' },
                      { label: 'Database', value: stack.database, icon: '🗄️', color: 'from-emerald-500/10 to-teal-500/5' },
                      { label: 'AI Layer', value: stack.aiLayer, icon: '🧠', color: 'from-rose-500/10 to-pink-500/5' },
                    ].map((item) => (
                      <div key={item.label} className={`glass glass-hover rounded-xl bg-gradient-to-br ${item.color} p-3.5 transition-all duration-300`}>
                        <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-500">
                          <span>{item.icon}</span><span>{item.label}</span>
                        </div>
                        <div className="mt-1.5 text-sm font-semibold text-slate-100">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tool recommendations */}
                {recommendations.length === 0 ? (
                  <div className="rounded-xl border border-slate-800/60 bg-slate-900/30 p-10 text-center">
                    <div className="text-3xl">🔍</div>
                    <div className="mt-2 text-sm text-slate-500">No tools matched for this combination.</div>
                  </div>
                ) : (
                  <div className="stagger-children space-y-8">
                    {recommendations.map((cat: TechCategory) => (
                      <div key={cat.id}>
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="text-2xl">{cat.icon}</span>
                          <h3 className="font-semibold text-slate-100">{cat.title}</h3>
                          <span className="text-[11px] text-slate-600">· {cat.options.length} option{cat.options.length === 1 ? '' : 's'}</span>
                        </div>
                        <p className="mb-3 text-xs leading-relaxed text-slate-500">{cat.description}</p>
                        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                          {cat.options.map((opt) => <TechCard key={opt.name} option={opt} />)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </RevealSection>
          )}

          {activeTab === 'cost' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-100 mb-4">Cost Estimator Dashboard</h2>
                <CostEstimator input={{ ...ideaInput, name: 'My Startup' }} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'roadmap' && (
            <RevealSection>
              <Roadmap category={category} />
            </RevealSection>
          )}

          {activeTab === 'deploy' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <DeploymentGuides category={category} hosting={hosting} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'competitors' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <CompetitorAnalysis category={category} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'team' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-slate-100 mb-1">Team & Skill Gap Analyzer</h2>
                  <p className="text-xs text-slate-400">Input your team's skills to find gaps and get learning resources.</p>
                </div>
                <TeamSkillGap category={category} />

                <div className="section-divider my-8" />

                <div>
                  <h2 className="text-lg font-bold text-slate-100 mb-1">Legal & Compliance Checklist</h2>
                  <p className="text-xs text-slate-400 mb-4">India-focused: GST, DPDP, KYC, Terms of Service, Privacy Policy.</p>
                  <LegalChecklist />
                </div>
              </div>
            </RevealSection>
          )}

          {activeTab === 'funding' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-100 mb-4">Funding Readiness Score</h2>
                <FundingScore input={{ ...ideaInput, name: 'My Startup' }} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'code' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-100 mb-4">AI-Powered Code Snippets</h2>
                <CodeSnippets category={category} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'integrations' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <IntegrationMarketplace category={category} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'progress' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <ProgressTracker />
              </div>
            </RevealSection>
          )}

          {activeTab === 'pivot' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-100 mb-4">PIVOT Mode</h2>
                <PivotMode input={{ ...ideaInput, name: 'My Startup' }} />
              </div>
            </RevealSection>
          )}

          {activeTab === 'reviews' && (
            <RevealSection>
              <div className="glass-card rounded-2xl p-6">
                <CommunityReviews category={category} />
              </div>
            </RevealSection>
          )}
        </ContentTransition>

        {/* ── FOOTER ── */}
        <footer className="mt-14 flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-3 text-[11px] text-slate-600">
            <span className="h-px w-12 bg-slate-800" />
            <span>Built for Indian founders · stack.dev</span>
            <span className="h-px w-12 bg-slate-800" />
          </div>
          <p className="text-[10px] text-slate-700">Adjust category, users, and hosting — results update instantly.</p>
        </footer>
      </div>

      <ChatBot context={{ category, users, hosting }} />
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </div>
  )
}

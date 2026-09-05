import type { StartupCategory, UserScale } from '../techStackData'

export type IdeaInput = {
  name: string
  description: string
  targetMarket: 'B2B' | 'B2C' | 'B2B2C'
  category: StartupCategory
  users: UserScale
  monetization: 'freemium' | 'subscription' | 'usage-based' | 'one-time' | 'ads'
}

export type IdeaValidation = {
  feasibilityScore: number
  complexityScore: number
  marketReadiness: number
  overallScore: number
  verdict: string
  strengths: string[]
  risks: string[]
  pivotSuggestions: string[]
  nicheSuggestions: string[]
}

export type CostBreakdown = {
  category: string
  monthly: number
  annual: number
  items: { name: string; cost: number; note?: string }[]
}

export type CostEstimate = {
  totalMonthlyINR: number
  totalMonthlyUSD: number
  totalAnnualINR: number
  totalAnnualUSD: number
  breakdowns: CostBreakdown[]
  milestones: { users: string; monthlyINR: number; monthlyUSD: number }[]
}

export type Competitor = {
  name: string
  description: string
  pricing: string
  strengths: string[]
  weaknesses: string[]
  marketShare: 'leader' | 'challenger' | 'niche' | 'newcomer'
  suggestion: string
}

export type SkillGap = {
  skill: string
  required: number
  current: number
  gap: number
  priority: 'critical' | 'important' | 'nice-to-have'
  resources: { title: string; url: string; type: 'course' | 'article' | 'tool' | 'community' }[]
}

export type LegalItem = {
  id: string
  title: string
  description: string
  deadline: string
  cost: string
  priority: 'mandatory' | 'recommended' | 'optional'
  category: string
  template?: string
}

export type FundingScore = {
  overall: number
  dimensions: { name: string; score: number; maxScore: number; tip: string }[]
  strengths: string[]
  improvements: string[]
}

export type CommunityReview = {
  id: string
  author: string
  rating: number
  text: string
  tags: string[]
  upvotes: number
  date: string
  replies: number
}

export type CodeSnippet = {
  id: string
  title: string
  language: string
  category: string
  description: string
  code: string
  dependencies: string[]
  setupSteps: string[]
}

export type Integration = {
  id: string
  name: string
  category: string
  description: string
  provider: string
  snippet: CodeSnippet
}

export type ProgressEntry = {
  id: string
  date: string
  title: string
  description: string
  category: 'milestone' | 'blocker' | 'update' | 'launch'
  tags: string[]
}

export type PivotSuggestion = {
  id: string
  type: 'keep' | 'rebuild' | 'pivot'
  area: string
  reason: string
  impact: 'high' | 'medium' | 'low'
  effort: 'low' | 'medium' | 'high'
}

// ─── IDEA VALIDATION ENGINE ─────────────────────────────

const CATEGORY_COMPLEXITY: Record<StartupCategory, number> = {
  'AI Agent SaaS': 9,
  'High-Throughput API Service': 8,
  'Real-time Analytics Dashboard': 7,
  'Full-Stack Mobile/Web App': 6,
}

const CATEGORY_MARKET_READINESS: Record<StartupCategory, number> = {
  'AI Agent SaaS': 9,
  'Full-Stack Mobile/Web App': 8,
  'Real-time Analytics Dashboard': 7,
  'High-Throughput API Service': 6,
}

export function validateIdea(input: IdeaInput): IdeaValidation {
  const complexity = CATEGORY_COMPLEXITY[input.category]
  const marketReadiness = CATEGORY_MARKET_READINESS[input.category]

  let feasibilityScore = 7
  if (input.targetMarket === 'B2B') feasibilityScore += 1
  if (input.targetMarket === 'B2C' && input.users === '1M') feasibilityScore -= 1
  if (input.monetization === 'freemium') feasibilityScore += 1
  if (input.monetization === 'subscription') feasibilityScore += 0.5

  feasibilityScore = Math.min(10, Math.max(1, Math.round(feasibilityScore * 10) / 10))
  const overallScore = Math.round(((feasibilityScore + complexity + marketReadiness) / 3) * 10) / 10

  const strengths: string[] = []
  const risks: string[] = []
  const pivotSuggestions: string[] = []
  const nicheSuggestions: string[] = []

  if (input.category === 'AI Agent SaaS') {
    strengths.push('High-growth market with strong investor interest', 'AI tools have high perceived value')
    risks.push('API costs can spike unpredictably', 'Requires continuous model updates', 'Competitive landscape with well-funded players')
    nicheSuggestions.push('Vertical-specific AI agents (legal, healthcare, education)', 'AI agents for Indian regional languages', 'AI-powered compliance automation for Indian businesses')
    pivotSuggestions.push('Consider B2B focus for higher ARPU', 'Explore white-label AI agent platform', 'Add an on-premise option for enterprise clients')
  } else if (input.category === 'Full-Stack Mobile/Web App') {
    strengths.push('Broad market appeal', 'Mature ecosystem and tooling', 'Clear monetization paths')
    risks.push('App store approval can be slow', 'User retention challenges', 'Cross-platform development adds complexity')
    nicheSuggestions.push('India-first super-app for underserved vertical', 'Ed-tech with vernacular content', 'Health-tech with telemedicine integration')
    pivotSuggestions.push('Start with web-only to validate faster', 'Focus on one platform first (iOS or Android)', 'Consider Progressive Web App (PWA) for faster launch')
  } else if (input.category === 'Real-time Analytics Dashboard') {
    strengths.push('Growing demand for data-driven decisions', 'Recurring revenue model', 'Technical moat once built')
    risks.push('Requires significant data infrastructure', 'Long sales cycles for B2B', 'Data privacy compliance complexity')
    nicheSuggestions.push('Analytics for Indian e-commerce sellers', 'Real-time monitoring for Indian fintech', 'IoT analytics for Indian manufacturing')
    pivotSuggestions.push('Start with a specific industry vertical', 'Offer managed analytics as a service', 'Build an API-first product for developers')
  } else if (input.category === 'High-Throughput API Service') {
    strengths.push('Developer-centric with clear pricing', 'Scalable architecture', 'Strong moat with performance')
    risks.push('Infrastructure costs at scale', 'Requires deep technical expertise', 'Longer time to market')
    nicheSuggestions.push('India-specific payment reconciliation API', 'Vernacular NLP API for Indian languages', 'Compliance-as-a-service API for Indian startups')
    pivotSuggestions.push('Consider usage-based pricing from day one', 'Build an SDK to reduce integration friction', 'Focus on one high-value API endpoint first')
  }

  if (input.users === '1M') {
    risks.push('Infrastructure costs will be significant at this scale')
  }

  let verdict = ''
  if (overallScore >= 8) verdict = 'Strong idea with good market timing. Focus on execution and differentiation.'
  else if (overallScore >= 6) verdict = 'Viable idea with manageable risks. Refine your niche to stand out.'
  else verdict = 'Needs more validation before committing. Consider a lighter MVP or pivot.'

  return { feasibilityScore, complexityScore: complexity, marketReadiness, overallScore, verdict, strengths, risks, pivotSuggestions, nicheSuggestions }
}

// ─── COST ESTIMATOR ENGINE ───────────────────────────────

const INR_TO_USD = 83.5

function scaleMultiplier(users: UserScale): number {
  return { '1K': 1, '10K': 2.5, '100K': 6, '1M': 15 }[users]
}

export function estimateCosts(input: IdeaInput): CostEstimate {
  const mult = scaleMultiplier(input.users)
  const base = 50

  const breakdowns: CostBreakdown[] = [
    {
      category: 'Compute',
      monthly: Math.round(base * mult * 0.35),
      annual: Math.round(base * mult * 0.35 * 12),
      items: [
        { name: 'App hosting (Vercel/Railway)', cost: Math.round(base * mult * 0.15), note: 'Scales with traffic' },
        { name: 'API server', cost: Math.round(base * mult * 0.12) },
        { name: 'Background jobs', cost: Math.round(base * mult * 0.08) },
      ],
    },
    {
      category: 'Database',
      monthly: Math.round(base * mult * 0.2),
      annual: Math.round(base * mult * 0.2 * 12),
      items: [
        { name: 'PostgreSQL (Supabase/Railway)', cost: Math.round(base * mult * 0.12), note: 'Includes backups' },
        { name: 'Redis cache', cost: Math.round(base * mult * 0.05) },
        { name: 'File storage', cost: Math.round(base * mult * 0.03) },
      ],
    },
    {
      category: 'AI / ML',
      monthly: input.category === 'AI Agent SaaS' ? Math.round(base * mult * 0.25) : Math.round(base * mult * 0.08),
      annual: input.category === 'AI Agent SaaS' ? Math.round(base * mult * 0.25 * 12) : Math.round(base * mult * 0.08 * 12),
      items: [
        { name: 'LLM API (OpenAI/Anthropic)', cost: input.category === 'AI Agent SaaS' ? Math.round(base * mult * 0.18) : Math.round(base * mult * 0.04), note: 'Per-token billing' },
        { name: 'Embeddings / RAG', cost: Math.round(base * mult * 0.04) },
        { name: 'Model hosting (self-host)', cost: Math.round(base * mult * 0.03) },
      ],
    },
    {
      category: 'Auth & Payments',
      monthly: Math.round(base * mult * 0.1),
      annual: Math.round(base * mult * 0.1 * 12),
      items: [
        { name: 'Auth provider', cost: Math.round(base * mult * 0.04), note: 'Supabase free tier covers early stage' },
        { name: 'Payment gateway fees', cost: Math.round(base * mult * 0.06), note: '~2% per transaction' },
      ],
    },
    {
      category: 'Monitoring & CI/CD',
      monthly: Math.round(base * mult * 0.05),
      annual: Math.round(base * mult * 0.05 * 12),
      items: [
        { name: 'Sentry error tracking', cost: Math.round(base * mult * 0.02) },
        { name: 'Analytics (PostHog)', cost: Math.round(base * mult * 0.02) },
        { name: 'CI/CD (GitHub Actions)', cost: Math.round(base * mult * 0.01) },
      ],
    },
  ]

  const totalMonthlyUSD = breakdowns.reduce((s, b) => s + b.monthly, 0)
  const totalAnnualUSD = breakdowns.reduce((s, b) => s + b.annual, 0)

  const milestones = (['1K', '10K', '100K', '1M'] as UserScale[]).map((u) => ({
    users: u,
    monthlyINR: Math.round(base * scaleMultiplier(u) * INR_TO_USD),
    monthlyUSD: Math.round(base * scaleMultiplier(u)),
  }))

  return {
    totalMonthlyINR: Math.round(totalMonthlyUSD * INR_TO_USD),
    totalMonthlyUSD,
    totalAnnualINR: Math.round(totalAnnualUSD * INR_TO_USD),
    totalAnnualUSD,
    breakdowns,
    milestones,
  }
}

// ─── COMPETITOR ANALYSIS ─────────────────────────────────

const COMPETITOR_DB: Record<StartupCategory, Competitor[]> = {
  'AI Agent SaaS': [
    { name: 'Langchain Agents', description: 'Open-source agent framework', pricing: 'Free (self-host)', strengths: ['Massive community', 'Flexible tooling'], weaknesses: ['No managed hosting', 'Steep learning curve'], marketShare: 'leader', suggestion: 'Differentiate with vertical-specific agents or managed hosting' },
    { name: 'Relevance AI', description: 'No-code AI agent builder', pricing: '$199+/mo', strengths: ['No-code interface', 'Fast prototyping'], weaknesses: ['Expensive at scale', 'Limited customization'], marketShare: 'challenger', suggestion: 'Target developers who need more control than no-code tools' },
    { name: 'Voiceflow', description: 'Conversational AI platform', pricing: '$50/mo+', strengths: ['Strong UX builder', 'Multi-channel'], weaknesses: ['Limited LLM support', 'Enterprise pricing'], marketShare: 'challenger', suggestion: 'Focus on Indian languages and India-specific use cases' },
  ],
  'Full-Stack Mobile/Web App': [
    { name: 'FlutterFlow', description: 'No-code Flutter app builder', pricing: 'Free tier + $30/mo', strengths: ['Rapid prototyping', 'Visual builder'], weaknesses: ['Code export quality', 'Vendor lock-in'], marketShare: 'leader', suggestion: 'Offer better code quality and real developer workflows' },
    { name: 'Supabase + Next.js', description: 'Open-source full-stack', pricing: 'Free tier + pay-as-you-go', strengths: ['Open-source', 'Great DX'], weaknesses: ['Requires coding', 'No visual builder'], marketShare: 'leader', suggestion: 'Add opinionated templates and scaffolding for faster start' },
    { name: 'Adalo', description: 'No-code app builder', pricing: '$36/mo+', strengths: ['Easy to use', 'Good for MVPs'], weaknesses: ['Limited scalability', 'Performance issues'], marketShare: 'niche', suggestion: 'Target Indian SMBs with affordable pricing in INR' },
  ],
  'Real-time Analytics Dashboard': [
    { name: 'Mixpanel', description: 'Product analytics platform', pricing: 'Free tier + custom', strengths: ['Mature product', 'Strong funnel analysis'], weaknesses: ['Expensive at scale', 'Complex pricing'], marketShare: 'leader', suggestion: 'Offer transparent pricing and simpler setup for Indian startups' },
    { name: 'PostHog', description: 'Open-source analytics', pricing: 'Free tier + $0.00031/event', strengths: ['Open-source', 'All-in-one'], weaknesses: ['Newer product', 'Self-hosting complexity'], marketShare: 'challenger', suggestion: 'Build industry-specific dashboards for Indian e-commerce/fintech' },
    { name: 'Amplitude', description: 'Digital analytics platform', pricing: 'Free tier + enterprise', strengths: ['Advanced analytics', 'Strong ML features'], weaknesses: ['Expensive', 'Complex implementation'], marketShare: 'leader', suggestion: 'Simplify for early-stage startups with pre-built templates' },
  ],
  'High-Throughput API Service': [
    { name: 'RapidAPI', description: 'API marketplace and management', pricing: 'Free tier + $10/mo+', strengths: ['Huge marketplace', 'Built-in monetization'], weaknesses: ['Revenue share model', 'Limited control'], marketShare: 'leader', suggestion: 'Focus on India-specific APIs not on RapidAPI' },
    { name: 'Postman', description: 'API development platform', pricing: 'Free + $14/user/mo', strengths: ['Industry standard', 'Great testing tools'], weaknesses: ['Not for API hosting', 'Enterprise pricing'], marketShare: 'leader', suggestion: 'Combine API hosting with built-in developer tools' },
    { name: 'Kong', description: 'API gateway and management', pricing: 'Free tier + enterprise', strengths: ['Enterprise-grade', 'Plugin ecosystem'], weaknesses: ['Complex setup', 'Enterprise pricing'], marketShare: 'challenger', suggestion: 'Offer simplified managed version for Indian startups' },
  ],
}

export function getCompetitors(category: StartupCategory): Competitor[] {
  return COMPETITOR_DB[category] ?? []
}

// ─── TEAM & SKILL GAP ANALYZER ──────────────────────────

const SKILL_DB: Record<string, { required: number; resources: SkillGap['resources'] }> = {
  'React/Next.js': { required: 7, resources: [{ title: 'Next.js Docs', url: 'https://nextjs.org/docs', type: 'article' }, { title: 'React Course', url: 'https://react.dev', type: 'course' }] },
  'TypeScript': { required: 7, resources: [{ title: 'TS Handbook', url: 'https://typescriptlang.org/docs', type: 'article' }, { title: 'Total TypeScript', url: 'https://totaltypescript.com', type: 'course' }] },
  'Node.js': { required: 6, resources: [{ title: 'Node.js Docs', url: 'https://nodejs.org/docs', type: 'article' }, { title: 'Node Crash Course', url: 'https://youtube.com/watch?v=fBNz5xF-Kx4', type: 'course' }] },
  'Python': { required: 6, resources: [{ title: 'Python Docs', url: 'https://docs.python.org/3', type: 'article' }, { title: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com', type: 'course' }] },
  'PostgreSQL': { required: 6, resources: [{ title: 'PostgreSQL Tutorial', url: 'https://postgresqltutorial.com', type: 'article' }, { title: 'SQL Practice', url: 'https://sqlbolt.com', type: 'tool' }] },
  'Docker': { required: 5, resources: [{ title: 'Docker Docs', url: 'https://docs.docker.com', type: 'article' }, { title: 'Docker Course', url: 'https://docker.com/get-started', type: 'course' }] },
  'AWS/Cloud': { required: 5, resources: [{ title: 'AWS Free Tier', url: 'https://aws.amazon.com/free', type: 'tool' }, { title: 'AWS Training', url: 'https://explore.skillbuilder.aws', type: 'course' }] },
  'UI/UX Design': { required: 5, resources: [{ title: 'Figma Course', url: 'https://figma.com', type: 'tool' }, { title: 'Design Systems', url: 'https://designsystems.guide', type: 'article' }] },
  'AI/ML': { required: 7, resources: [{ title: 'Hugging Face Course', url: 'https://huggingface.co/course', type: 'course' }, { title: 'LangChain Docs', url: 'https://docs.langchain.com', type: 'article' }] },
  'DevOps/CI-CD': { required: 5, resources: [{ title: 'GitHub Actions', url: 'https://docs.github.com/actions', type: 'article' }, { title: 'Vercel Deploy', url: 'https://vercel.com/docs', type: 'article' }] },
  'Security': { required: 5, resources: [{ title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten', type: 'article' }, { title: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop', type: 'tool' }] },
  'Payment Integration': { required: 5, resources: [{ title: 'Razorpay Docs', url: 'https://razorpay.com/docs', type: 'article' }, { title: 'Stripe Docs', url: 'https://stripe.com/docs', type: 'article' }] },
  'React Native': { required: 6, resources: [{ title: 'RN Docs', url: 'https://reactnative.dev', type: 'article' }, { title: 'Expo Docs', url: 'https://docs.expo.dev', type: 'article' }] },
  'Go (Golang)': { required: 6, resources: [{ title: 'Go Tour', url: 'https://tour.golang.org', type: 'course' }, { title: 'Go by Example', url: 'https://gobyexample.com', type: 'article' }] },
  'Redis': { required: 4, resources: [{ title: 'Redis University', url: 'https://university.redis.com', type: 'course' }, { title: 'Redis Docs', url: 'https://redis.io/docs', type: 'article' }] },
}

const CATEGORY_SKILLS: Record<StartupCategory, string[]> = {
  'AI Agent SaaS': ['React/Next.js', 'TypeScript', 'Python', 'PostgreSQL', 'AI/ML', 'Docker', 'AWS/Cloud', 'Security', 'Payment Integration'],
  'Full-Stack Mobile/Web App': ['React/Next.js', 'TypeScript', 'React Native', 'PostgreSQL', 'UI/UX Design', 'AWS/Cloud', 'DevOps/CI-CD', 'Payment Integration'],
  'Real-time Analytics Dashboard': ['React/Next.js', 'TypeScript', 'Python', 'PostgreSQL', 'Redis', 'Go (Golang)', 'Docker', 'AWS/Cloud', 'Security'],
  'High-Throughput API Service': ['TypeScript', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'AWS/Cloud', 'DevOps/CI-CD', 'Security', 'Payment Integration'],
}

export function analyzeSkillGaps(
  category: StartupCategory,
  userSkills: { skill: string; level: number }[],
): SkillGap[] {
  const requiredSkills = CATEGORY_SKILLS[category]
  const skillMap = new Map(userSkills.map((s) => [s.skill, s.level]))

  return requiredSkills.map((skillName) => {
    const req = SKILL_DB[skillName]
    const current = skillMap.get(skillName) ?? 0
    const gap = Math.max(0, req.required - current)
    const priority: SkillGap['priority'] = gap >= 5 ? 'critical' : gap >= 3 ? 'important' : 'nice-to-have'

    return {
      skill: skillName,
      required: req.required,
      current,
      gap,
      priority,
      resources: req.resources,
    }
  }).sort((a, b) => b.gap - a.gap)
}

// ─── LEGAL & COMPLIANCE CHECKLIST ────────────────────────

export function getLegalChecklist(): LegalItem[] {
  return [
    { id: 'gst', title: 'GST Registration', description: 'Register for Goods & Services Tax if annual turnover exceeds ₹20L (₹10L for NE states)', deadline: 'Before launch or when revenue hits threshold', cost: 'Free (self) / ₹1,000-5,000 (CA)', priority: 'mandatory', category: 'Tax' },
    { id: 'company', title: 'Company Registration', description: 'Register as Private Limited (recommended) or LLP. Pvt Ltd preferred for VC funding.', deadline: 'Before seeking investment', cost: '₹8,000-15,000 (Registrar)', priority: 'mandatory', category: 'Entity' },
    { id: 'dpdp', title: 'DPDP Act Compliance', description: 'Digital Personal Data Protection Act 2023 — consent mechanisms, data processing notices, DPO appointment.', deadline: 'Mandatory when processing personal data', cost: 'Legal review: ₹20,000-50,000', priority: 'mandatory', category: 'Privacy' },
    { id: 'kyc', title: 'KYC/AML Compliance', description: 'Know Your Customer and Anti-Money Laundering compliance if handling financial transactions.', deadline: 'Before processing payments', cost: 'Varies by provider', priority: 'mandatory', category: 'Financial' },
    { id: 'tos', title: 'Terms of Service', description: 'Legal terms governing use of your platform. Include liability limitations, user obligations, dispute resolution.', deadline: 'Before public launch', cost: '₹5,000-20,000 (drafting)', priority: 'mandatory', category: 'Legal' },
    { id: 'privacy', title: 'Privacy Policy', description: 'Required under DPDP Act. Explain data collection, processing, storage, sharing, and user rights.', deadline: 'Before public launch', cost: '₹5,000-15,000 (drafting)', priority: 'mandatory', category: 'Privacy' },
    { id: 'trademark', title: 'Trademark Registration', description: 'Protect your brand name and logo. File with Indian Trade Marks Registry.', deadline: 'Within 6 months of launch', cost: '₹4,500-9,000 per class', priority: 'recommended', category: 'IP' },
    { id: 'dsc', title: 'Digital Signature Certificate', description: 'Required for company registration and various filings. Class 3 DSC recommended.', deadline: 'Before company registration', cost: '₹1,000-3,000', priority: 'mandatory', category: 'Entity' },
    { id: 'startup_india', title: 'Startup India Registration', description: 'Register under DPIIT for tax benefits, self-certification for labour laws, and fast-track patent applications.', deadline: 'Within 10 years of incorporation', cost: 'Free', priority: 'recommended', category: 'Benefits' },
    { id: 'data_local', title: 'Data Localization Check', description: 'Ensure critical personal data is stored in India as per DPDP Act requirements.', deadline: 'Architecture planning phase', cost: 'Infrastructure cost varies', priority: 'recommended', category: 'Privacy' },
    { id: 'soc2', title: 'SOC 2 Type II', description: 'Security audit certification needed for enterprise B2B sales. Start准备 early.', deadline: 'Before enterprise sales', cost: '₹5-15 lakhs (audit)', priority: 'optional', category: 'Security' },
    { id: 'iso', title: 'ISO 27001', description: 'Information security management certification. Adds credibility for enterprise clients.', deadline: 'Growth stage', cost: '₹3-10 lakhs', priority: 'optional', category: 'Security' },
  ]
}

// ─── FUNDING READINESS SCORE ─────────────────────────────

export function calculateFundingScore(input: IdeaInput): FundingScore {
  const dimensions = [
    { name: 'Market Size', score: input.category === 'AI Agent SaaS' ? 9 : 7, maxScore: 10, tip: 'TAM/SAM/SOM analysis needed. India SaaS market is $15B+.' },
    { name: 'Team Readiness', score: 6, maxScore: 10, tip: 'Build a team with complementary skills. Solo founders face skepticism.' },
    { name: 'Product Maturity', score: input.users === '1K' ? 4 : input.users === '10K' ? 6 : 8, maxScore: 10, tip: 'Having a working MVP with real users is crucial.' },
    { name: 'Business Model', score: input.monetization === 'subscription' ? 8 : input.monetization === 'usage-based' ? 7 : 5, maxScore: 10, tip: 'SaaS subscription models are most favored by Indian VCs.' },
    { name: 'Competitive Moat', score: input.category === 'AI Agent SaaS' ? 7 : 6, maxScore: 10, tip: 'Focus on defensible advantages: data, network effects, or deep domain expertise.' },
    { name: 'Traction', score: input.users === '100K' || input.users === '1M' ? 8 : input.users === '10K' ? 6 : 3, maxScore: 10, tip: 'Monthly active users, revenue growth rate, and retention metrics matter most.' },
    { name: 'India Relevance', score: 8, maxScore: 10, tip: 'India-focused solutions get bonus points. Mention INR pricing and local impact.' },
    { name: 'Cap Table Cleanliness', score: 7, maxScore: 10, tip: 'Keep cap table clean. Use ESOPs for early team members. Avoid complex structures.' },
  ]

  const overall = Math.round(dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length * 10) / 10

  return {
    overall,
    dimensions,
    strengths: [
      'Strong market timing for this category',
      'India-specific positioning adds differentiation',
      'Technical founder capability demonstrated',
    ],
    improvements: [
      'Add revenue metrics and growth projections',
      'Prepare detailed competitive analysis',
      'Build advisory board with industry experts',
      'Create a clear 18-month financial model',
    ],
  }
}

// ─── COMMUNITY REVIEWS (MOCK) ───────────────────────────

export function getMockReviews(category: StartupCategory): CommunityReview[] {
  const reviews: Record<StartupCategory, CommunityReview[]> = {
    'AI Agent SaaS': [
      { id: 'r1', author: 'Priya K.', rating: 5, text: 'Great stack recommendation for our AI SaaS. The India-specific notes were spot on — especially the Ollama self-hosting tip.', tags: ['helpful', 'india-specific'], upvotes: 24, date: '2024-11-15', replies: 3 },
      { id: 'r2', author: 'Arjun M.', rating: 4, text: 'Cost estimates were accurate within 20% of our actual bills. Would love to see more Indian cloud provider options.', tags: ['accurate', 'needs-improvement'], upvotes: 18, date: '2024-12-01', replies: 5 },
      { id: 'r3', author: 'Sneha R.', rating: 5, text: 'The roadmap saved us 2 weeks of planning. Week-by-week breakdown with hours was exactly what we needed.', tags: ['roadmap', 'time-saving'], upvotes: 31, date: '2025-01-10', replies: 2 },
    ],
    'Full-Stack Mobile/Web App': [
      { id: 'r4', author: 'Vikram S.', rating: 4, text: 'Solid recommendations for a mobile-first app. The Razorpay vs Stripe comparison was very helpful.', tags: ['payments', 'helpful'], upvotes: 19, date: '2024-11-20', replies: 4 },
      { id: 'r5', author: 'Ananya P.', rating: 5, text: 'Used this to validate our tech choices. The Supabase vs Firebase breakdown convinced us to go with Supabase.', tags: ['tech-stack', 'validation'], upvotes: 27, date: '2024-12-15', replies: 1 },
      { id: 'r6', author: 'Rohan D.', rating: 3, text: 'Good for web, but the React Native guidance could be more detailed. Need more mobile-specific advice.', tags: ['mobile', 'needs-detail'], upvotes: 12, date: '2025-01-05', replies: 6 },
    ],
    'Real-time Analytics Dashboard': [
      { id: 'r7', author: 'Karthik L.', rating: 5, text: 'The TimescaleDB + Redis stack recommendation was perfect for our analytics dashboard. Great performance.', tags: ['performance', 'accurate'], upvotes: 22, date: '2024-11-25', replies: 2 },
      { id: 'r8', author: 'Meera J.', rating: 4, text: 'Cost estimates are conservative which is good. Would love integration with actual cloud pricing APIs.', tags: ['costs', 'feature-request'], upvotes: 15, date: '2024-12-20', replies: 3 },
      { id: 'r9', author: 'Aditya N.', rating: 5, text: 'The legal compliance checklist saved us from a DPDP Act oversight. Essential for any Indian SaaS.', tags: ['legal', 'must-have'], upvotes: 35, date: '2025-01-12', replies: 8 },
    ],
    'High-Throughput API Service': [
      { id: 'r10', author: 'Sanjay T.', rating: 4, text: 'Great for API-first products. The rate limiting and security section was particularly useful.', tags: ['security', 'api'], upvotes: 20, date: '2024-11-18', replies: 3 },
      { id: 'r11', author: 'Deepa W.', rating: 5, text: 'Used the deployment guides to set up Docker + GitHub Actions. Production-ready in 2 days.', tags: ['deployment', 'fast'], upvotes: 28, date: '2024-12-10', replies: 1 },
      { id: 'r12', author: 'Rahul B.', rating: 4, text: 'Would love to see Go/Rust-specific recommendations. Currently very TypeScript/Python focused.', tags: ['languages', 'feature-request'], upvotes: 16, date: '2025-01-08', replies: 4 },
    ],
  }
  return reviews[category] ?? []
}

// ─── CODE SNIPPETS ───────────────────────────────────────

export function getCodeSnippets(category: StartupCategory): CodeSnippet[] {
  const baseSnippets: CodeSnippet[] = [
    {
      id: 'env-example',
      title: '.env.example',
      language: 'bash',
      category: 'setup',
      description: 'Environment variables template for your project',
      code: `# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# AI / LLM
OPENAI_API_KEY=sk-your-key
ANTHROPIC_API_KEY=sk-ant-your-key

# Payments (Razorpay)
RAZORPAY_KEY_ID=rzp_test_your-key
RAZORPAY_KEY_SECRET=your-secret

# Email (Resend)
RESEND_API_KEY=re_your-key

# Monitoring
SENTRY_DSN=https://your-dsn@sentry.io/project-id`,
      dependencies: [],
      setupSteps: ['Copy to .env.local', 'Fill in values from respective dashboards', 'Restart dev server'],
    },
    {
      id: 'docker-compose',
      title: 'docker-compose.yml',
      language: 'yaml',
      category: 'deployment',
      description: 'Docker Compose setup for local development',
      code: `version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@db:5432/app
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:`,
      dependencies: ['Docker', 'Docker Compose'],
      setupSteps: ['Install Docker Desktop', 'Run docker-compose up -d', 'Access app at localhost:3000'],
    },
    {
      id: 'github-actions',
      title: '.github/workflows/ci.yml',
      language: 'yaml',
      category: 'deployment',
      description: 'GitHub Actions CI/CD pipeline',
      code: `name: CI/CD
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'`,
      dependencies: ['GitHub account', 'Vercel account'],
      setupSteps: ['Create .github/workflows directory', 'Add this file', 'Configure repository secrets'],
    },
  ]

  if (category === 'AI Agent SaaS') {
    baseSnippets.push({
      id: 'ai-stream',
      title: 'AI Streaming Chat API',
      language: 'typescript',
      category: 'ai',
      description: 'Server-Sent Events streaming endpoint for AI responses',
      code: `import { OpenAI } from 'openai'

const openai = new OpenAI()

export async function POST(req: Request) {
  const { messages } = await req.json()

  const stream = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages,
    stream: true,
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content ?? ''
        if (text) {
          controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ text })}\\n\\n\`))
        }
      }
      controller.enqueue(encoder.encode('data: [DONE]\\n\\n'))
      controller.close()
    },
  })

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}`,
      dependencies: ['openai'],
      setupSteps: ['Add OPENAI_API_KEY to .env', 'Install: npm i openai', 'Use with fetch() on client-side'],
    })
  }

  if (category === 'Full-Stack Mobile/Web App') {
    baseSnippets.push({
      id: 'auth-middleware',
      title: 'Auth Middleware',
      language: 'typescript',
      category: 'auth',
      description: 'Supabase auth middleware for protected routes',
      code: `import { createClient } from '@supabase/supabase-js'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  const { data: { user } } = await supabase.auth.getUser()

  if (!user && !request.nextUrl.pathname.startsWith('/auth')) {
    return NextResponse.redirect(new URL('/auth/signin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/settings/:path*'],
}`,
      dependencies: ['@supabase/supabase-js', 'next'],
      setupSteps: ['Add to middleware.ts in project root', 'Configure matching routes', 'Test with protected pages'],
    })
  }

  return baseSnippets
}

// ─── INTEGRATIONS ────────────────────────────────────────

export function getIntegrations(category: StartupCategory): Integration[] {
  const integrations: Integration[] = [
    {
      id: 'razorpay-sub',
      name: 'Razorpay Subscriptions',
      category: 'payments',
      description: 'Recurring payments with UPI and card support',
      provider: 'Razorpay',
      snippet: {
        id: 'razorpay-sub-code',
        title: 'Razorpay Subscription Setup',
        language: 'typescript',
        category: 'payments',
        description: 'Initialize Razorpay subscription checkout',
        code: `import Razorpay from 'razorpay'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

// Create subscription
const subscription = await razorpay.subscriptions.create({
  plan_id: 'plan_xxxxx',
  customer_notify: 1,
  total_count: 12,
})

// Verify webhook
import crypto from 'crypto'
function verifyWebhook(body: string, signature: string) {
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex')
  return expected === signature
}`,
        dependencies: ['razorpay'],
        setupSteps: ['Get API keys from Razorpay dashboard', 'Create subscription plans', 'Configure webhook endpoint'],
      },
    },
    {
      id: 'sentry-monitoring',
      name: 'Sentry Error Tracking',
      category: 'monitoring',
      description: 'Real-time error tracking and performance monitoring',
      provider: 'Sentry',
      snippet: {
        id: 'sentry-init',
        title: 'Sentry Initialization',
        language: 'typescript',
        category: 'monitoring',
        description: 'Set up Sentry for error tracking',
        code: `import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [
    Sentry.replayIntegration(),
  ],
})

// Capture custom error
try {
  riskyOperation()
} catch (error) {
  Sentry.captureException(error, {
    tags: { module: 'payments' },
    extra: { userId: user.id },
  })
}`,
        dependencies: ['@sentry/nextjs'],
        setupSteps: ['Create Sentry account', 'Add DSN to .env', 'Upload source maps for readable stack traces'],
      },
    },
    {
      id: 'resend-email',
      name: 'Resend Transactional Email',
      category: 'communication',
      description: 'Modern email API with React Email templates',
      provider: 'Resend',
      snippet: {
        id: 'resend-send',
        title: 'Send Transactional Email',
        language: 'typescript',
        category: 'communication',
        description: 'Send emails using Resend API',
        code: `import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'stack.dev <hello@yourapp.com>',
  to: user.email,
  subject: 'Welcome to the platform!',
  html: \`
    <div style="font-family: sans-serif;">
      <h1>Welcome, \${user.name}!</h1>
      <p>Your account is ready. Here's what to do next:</p>
      <ol>
        <li>Complete your profile</li>
        <li>Connect your first integration</li>
        <li>Start building!</li>
      </ol>
    </div>
  \`,
})`,
        dependencies: ['resend'],
        setupSteps: ['Get API key from Resend', 'Verify your domain', 'Create email templates'],
      },
    },
  ]

  if (category === 'AI Agent SaaS') {
    integrations.push({
      id: 'ollama-local',
      name: 'Ollama Local LLM',
      category: 'ai',
      description: 'Run open-source LLMs locally for zero API costs',
      provider: 'Ollama',
      snippet: {
        id: 'ollama-client',
        title: 'Ollama Client',
        language: 'typescript',
        category: 'ai',
        description: 'Connect to local Ollama instance',
        code: `const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434'

async function chat(prompt: string, model = 'llama3.1') {
  const response = await fetch(\`\${OLLAMA_URL}/api/chat\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      stream: false,
    }),
  })
  const data = await response.json()
  return data.message.content
}

// Embedding for RAG
async function embed(text: string, model = 'nomic-embed-text') {
  const response = await fetch(\`\${OLLAMA_URL}/api/embeddings\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt: text }),
  })
  const data = await response.json()
  return data.embedding
}`,
        dependencies: [],
        setupSteps: ['Install Ollama: curl -fsSL https://ollama.ai/install.sh | sh', 'Pull model: ollama pull llama3.1', 'Set OLLAMA_URL in .env'],
      },
    })
  }

  return integrations
}

// ─── PROGRESS TRACKER ────────────────────────────────────

const PROGRESS_KEY = 'stackdev_progress_tracker'

export function loadProgress(): ProgressEntry[] {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    return raw ? JSON.parse(raw) : getDefaultProgress()
  } catch {
    return getDefaultProgress()
  }
}

export function saveProgress(entries: ProgressEntry[]) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(entries))
  } catch { /* ignore */ }
}

export function addProgressEntry(entry: Omit<ProgressEntry, 'id' | 'date'>): ProgressEntry[] {
  const entries = loadProgress()
  const newEntry: ProgressEntry = {
    ...entry,
    id: `prog-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: new Date().toISOString(),
  }
  const updated = [newEntry, ...entries]
  saveProgress(updated)
  return updated
}

export function deleteProgressEntry(id: string): ProgressEntry[] {
  const entries = loadProgress().filter((e) => e.id !== id)
  saveProgress(entries)
  return entries
}

function getDefaultProgress(): ProgressEntry[] {
  return [
    { id: 'prog-1', date: '2025-01-15T10:00:00Z', title: 'Project kickoff', description: 'Defined project scope and tech stack choices', category: 'milestone', tags: ['planning'] },
    { id: 'prog-2', date: '2025-01-20T14:30:00Z', title: 'MVP core features ready', description: 'Basic auth, CRUD, and dashboard implemented', category: 'milestone', tags: ['development'] },
    { id: 'prog-3', date: '2025-02-01T09:15:00Z', title: 'Beta launch to 50 users', description: 'Deployed to production and onboarded first beta users', category: 'launch', tags: ['launch', 'beta'] },
  ]
}

export function exportProgress(entries: ProgressEntry[]): string {
  const lines = ['# Startup Progress Tracker', '']
  entries.forEach((e) => {
    const date = new Date(e.date).toLocaleDateString('en-IN')
    lines.push(`## ${e.title} (${date})`)
    lines.push(`**Category:** ${e.category}`)
    lines.push(`${e.description}`)
    if (e.tags.length) lines.push(`**Tags:** ${e.tags.join(', ')}`)
    lines.push('')
  })
  return lines.join('\n')
}

// ─── PIVOT MODE ──────────────────────────────────────────

export function analyzePivotOptions(input: IdeaInput, validation: IdeaValidation): PivotSuggestion[] {
  const suggestions: PivotSuggestion[] = []

  if (input.category === 'AI Agent SaaS') {
    suggestions.push(
      { id: 'p1', type: 'keep', area: 'Core AI Agent', reason: 'High market demand and strong investor interest', impact: 'high', effort: 'medium' },
      { id: 'p2', type: 'keep', area: 'LLM Integration', reason: 'LangChain is industry standard with strong ecosystem', impact: 'high', effort: 'low' },
      { id: 'p3', type: 'rebuild', area: 'Monetization', reason: 'Consider usage-based pricing instead of fixed plans for better alignment', impact: 'medium', effort: 'medium' },
      { id: 'p4', type: 'pivot', area: 'Target Market', reason: 'Narrow to specific verticals (legal, healthcare) for faster product-market fit', impact: 'high', effort: 'medium' },
      { id: 'p5', type: 'rebuild', area: 'Deployment', reason: 'Add self-hosted option for enterprise customers in regulated industries', impact: 'medium', effort: 'high' },
    )
  } else if (input.category === 'Full-Stack Mobile/Web App') {
    suggestions.push(
      { id: 'p1', type: 'keep', area: 'React Native', reason: 'Cross-platform reach with single codebase', impact: 'high', effort: 'low' },
      { id: 'p2', type: 'keep', area: 'Supabase Backend', reason: 'Generous free tier and rapid development', impact: 'high', effort: 'low' },
      { id: 'p3', type: 'rebuild', area: 'Offline Support', reason: 'Add offline-first capability for Indian users with spotty connectivity', impact: 'high', effort: 'high' },
      { id: 'p4', type: 'pivot', area: 'Platform Priority', reason: 'Launch Android-only first (95% of Indian mobile users)', impact: 'medium', effort: 'low' },
      { id: 'p5', type: 'keep', area: 'UI/UX', reason: 'Material Design 3 works well for Indian audience', impact: 'medium', effort: 'low' },
    )
  } else if (input.category === 'Real-time Analytics Dashboard') {
    suggestions.push(
      { id: 'p1', type: 'keep', area: 'TimescaleDB', reason: 'Best-in-class time-series performance', impact: 'high', effort: 'low' },
      { id: 'p2', type: 'keep', area: 'WebSocket Layer', reason: 'Real-time updates are core differentiator', impact: 'high', effort: 'medium' },
      { id: 'p3', type: 'rebuild', area: 'Data Ingestion', reason: 'Simplify the ingestion pipeline for faster time-to-value', impact: 'medium', effort: 'medium' },
      { id: 'p4', type: 'pivot', area: 'Vertical Focus', reason: 'Target Indian e-commerce analytics — underserved market', impact: 'high', effort: 'medium' },
      { id: 'p5', type: 'rebuild', area: 'Pricing', reason: 'Offer event-based pricing aligned with usage', impact: 'medium', effort: 'low' },
    )
  } else if (input.category === 'High-Throughput API Service') {
    suggestions.push(
      { id: 'p1', type: 'keep', area: 'FastAPI/Rust', reason: 'Performance-critical for high-throughput', impact: 'high', effort: 'medium' },
      { id: 'p2', type: 'keep', area: 'PostgreSQL + Redis', reason: 'Proven stack for API services', impact: 'high', effort: 'low' },
      { id: 'p3', type: 'rebuild', area: 'SDK Generation', reason: 'Auto-generate SDKs from OpenAPI for better developer experience', impact: 'medium', effort: 'medium' },
      { id: 'p4', type: 'pivot', area: 'API Domain', reason: 'Focus on India-specific APIs (payment reconciliation, compliance)', impact: 'high', effort: 'medium' },
      { id: 'p5', type: 'keep', area: 'Rate Limiting', reason: 'Essential for monetization and reliability', impact: 'high', effort: 'low' },
    )
  }

  return suggestions
}

import { StartupCategory } from './techStackData'

export type TaskPriority = 'Must-have' | 'Nice-to-have' | 'Polish'

export type TaskTag =
  | 'setup'
  | 'auth'
  | 'database'
  | 'ui'
  | 'api'
  | 'ai'
  | 'payment'
  | 'testing'
  | 'deployment'
  | 'analytics'
  | 'docs'

export interface RoadmapTask {
  id: string
  title: string
  description: string
  hours: number
  priority: TaskPriority
  tags: TaskTag[]
}

export interface RoadmapWeek {
  week: number
  title: string
  goal: string
  tasks: RoadmapTask[]
}

export interface RoadmapTemplate {
  duration: number
  totalHours: number
  weeks: RoadmapWeek[]
}

// ---------------- AI Agent SaaS (8 weeks) ----------------
const aiAgentRoadmap: RoadmapTemplate = {
  duration: 8,
  totalHours: 0, // computed below
  weeks: [
    {
      week: 1,
      title: 'Foundation & Auth',
      goal: 'Get a deployable Next.js + Supabase skeleton with user auth working end-to-end.',
      tasks: [
        {
          id: 'ai-w1-1',
          title: 'Initialize Next.js + Tailwind project',
          description: 'Scaffold Next.js 14 (App Router), TypeScript, Tailwind, ESLint, and deploy to Vercel preview.',
          hours: 3,
          priority: 'Must-have',
          tags: ['setup', 'ui'],
        },
        {
          id: 'ai-w1-2',
          title: 'Set up Supabase project & env vars',
          description: 'Create Supabase project, configure .env.example, link local + production environments.',
          hours: 2,
          priority: 'Must-have',
          tags: ['setup', 'database'],
        },
        {
          id: 'ai-w1-3',
          title: 'Implement email + Google OAuth',
          description: 'Use Supabase Auth for email magic links and Google OAuth. Add protected route middleware.',
          hours: 6,
          priority: 'Must-have',
          tags: ['auth'],
        },
        {
          id: 'ai-w1-4',
          title: 'Build landing page + sign-in flow',
          description: 'Create hero, features, pricing sections, and a polished sign-in/up UI.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w1-5',
          title: 'Set up Sentry for error tracking',
          description: 'Wire Sentry to capture client + server errors with environment tags.',
          hours: 2,
          priority: 'Nice-to-have',
          tags: ['analytics'],
        },
      ],
    },
    {
      week: 2,
      title: 'Core Schema & API',
      goal: 'Design the database schema for users, projects, and conversations; expose REST/Server Actions.',
      tasks: [
        {
          id: 'ai-w2-1',
          title: 'Design Postgres schema + RLS policies',
          description: 'Tables: users, projects, conversations, messages. Add row-level security so users only see their own data.',
          hours: 6,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'ai-w2-2',
          title: 'Build Server Actions for CRUD',
          description: 'Create, list, update, delete projects via Next.js Server Actions with Zod validation.',
          hours: 6,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'ai-w2-3',
          title: 'Build user dashboard skeleton',
          description: 'Sidebar, project list, empty states, and routing structure.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w2-4',
          title: 'Add PostHog for product analytics',
          description: 'Track signups, project creation, key feature usage. Build 1 funnel.',
          hours: 3,
          priority: 'Nice-to-have',
          tags: ['analytics'],
        },
      ],
    },
    {
      week: 3,
      title: 'LLM Integration',
      goal: 'Wire up OpenAI/Anthropic API with streaming, basic prompt templates, and token tracking.',
      tasks: [
        {
          id: 'ai-w3-1',
          title: 'Set up LLM provider abstraction',
          description: 'Create a unified interface supporting OpenAI, Anthropic, and Ollama. Use Vercel AI SDK.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ai', 'api'],
        },
        {
          id: 'ai-w3-2',
          title: 'Implement streaming chat endpoint',
          description: 'Server-Sent Events streaming with token-by-token UI updates. Handle abort + reconnection.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ai', 'api'],
        },
        {
          id: 'ai-w3-3',
          title: 'Add token usage tracking + rate limits',
          description: 'Store token usage in DB. Enforce per-user rate limits (e.g., 100 req/day on free tier).',
          hours: 5,
          priority: 'Must-have',
          tags: ['ai', 'database'],
        },
        {
          id: 'ai-w3-4',
          title: 'Build chat UI with message history',
          description: 'Chat bubbles, markdown rendering, code syntax highlighting, copy buttons.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 4,
      title: 'Agent Core Logic',
      goal: 'Add LangChain-based agent with tool calling, memory, and basic retrieval-augmented generation.',
      tasks: [
        {
          id: 'ai-w4-1',
          title: 'Integrate LangChain + tool definitions',
          description: 'Define 2-3 tools (web search, calculator, DB query) and an agent executor.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ai'],
        },
        {
          id: 'ai-w4-2',
          title: 'Add conversation memory',
          description: 'Store + retrieve conversation history; implement sliding window context.',
          hours: 5,
          priority: 'Must-have',
          tags: ['ai', 'database'],
        },
        {
          id: 'ai-w4-3',
          title: 'Add document upload + RAG',
          description: 'PDF/text upload, chunking, OpenAI embeddings, pgvector storage, similarity search.',
          hours: 10,
          priority: 'Nice-to-have',
          tags: ['ai', 'database'],
        },
        {
          id: 'ai-w4-4',
          title: 'Agent observability with LangSmith',
          description: 'Trace agent steps, token usage, latency. Debug failures.',
          hours: 4,
          priority: 'Nice-to-have',
          tags: ['ai', 'analytics'],
        },
      ],
    },
    {
      week: 5,
      title: 'Payments & Plans',
      goal: 'Integrate Razorpay subscriptions with 2-3 plans; gate features by tier.',
      tasks: [
        {
          id: 'ai-w5-1',
          title: 'Set up Razorpay account + KYC',
          description: 'Complete Razorpay onboarding, get API keys, configure webhook URLs.',
          hours: 3,
          priority: 'Must-have',
          tags: ['payment', 'setup'],
        },
        {
          id: 'ai-w5-2',
          title: 'Build pricing page + checkout flow',
          description: 'Pricing cards (Free/Pro/Team), Razorpay checkout, success/failure pages.',
          hours: 8,
          priority: 'Must-have',
          tags: ['payment', 'ui'],
        },
        {
          id: 'ai-w5-3',
          title: 'Handle webhooks + subscription state',
          description: 'Verify webhook signatures, update user.plan in DB on subscription events.',
          hours: 5,
          priority: 'Must-have',
          tags: ['payment', 'api'],
        },
        {
          id: 'ai-w5-4',
          title: 'Implement plan-based feature gates',
          description: 'Middleware/utility to check plan tier and gate LLM calls, uploads, etc.',
          hours: 4,
          priority: 'Must-have',
          tags: ['payment', 'api'],
        },
        {
          id: 'ai-w5-5',
          title: 'Build billing dashboard',
          description: 'Current plan, invoices, upgrade/downgrade, cancel subscription.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['payment', 'ui'],
        },
      ],
    },
    {
      week: 6,
      title: 'Polish & UX',
      goal: 'Refine the user experience: empty states, loading skeletons, error states, mobile responsiveness.',
      tasks: [
        {
          id: 'ai-w6-1',
          title: 'Add loading skeletons + optimistic UI',
          description: 'Replace spinners with skeletons; use optimistic updates for chat.',
          hours: 5,
          priority: 'Nice-to-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w6-2',
          title: 'Mobile responsive audit + fixes',
          description: 'Test all pages on iPhone SE, Pixel 5, iPad. Fix layout issues.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w6-3',
          title: 'Accessibility (WCAG AA) audit',
          description: 'Keyboard nav, ARIA labels, color contrast, screen reader testing.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w6-4',
          title: 'Add dark/light mode toggle',
          description: 'Theme switcher with system preference detection.',
          hours: 3,
          priority: 'Polish',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 7,
      title: 'Testing & Hardening',
      goal: 'Add tests, fix bugs, security review, performance optimization.',
      tasks: [
        {
          id: 'ai-w7-1',
          title: 'Write unit tests for critical paths',
          description: 'Auth, payment, LLM proxy, agent logic. Use Vitest.',
          hours: 8,
          priority: 'Must-have',
          tags: ['testing'],
        },
        {
          id: 'ai-w7-2',
          title: 'E2E tests with Playwright',
          description: 'Sign up → create project → send message → upgrade plan. Critical user journey.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['testing'],
        },
        {
          id: 'ai-w7-3',
          title: 'Security review (OWASP Top 10)',
          description: 'SQL injection, XSS, CSRF, secret management, rate limiting.',
          hours: 5,
          priority: 'Must-have',
          tags: ['testing'],
        },
        {
          id: 'ai-w7-4',
          title: 'Performance optimization',
          description: 'Lighthouse 90+ on key pages. Bundle size audit. Database query optimization.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['testing'],
        },
      ],
    },
    {
      week: 8,
      title: 'Launch Prep',
      goal: 'Deploy to production, set up monitoring, write launch materials.',
      tasks: [
        {
          id: 'ai-w8-1',
          title: 'Production deployment + CI/CD',
          description: 'GitHub Actions, Vercel production env, Supabase prod DB, Razorpay live keys.',
          hours: 4,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'ai-w8-2',
          title: 'Set up monitoring dashboards',
          description: 'Sentry alerts, PostHog funnels, uptime monitoring (Better Stack).',
          hours: 3,
          priority: 'Must-have',
          tags: ['deployment', 'analytics'],
        },
        {
          id: 'ai-w8-3',
          title: 'Write launch content',
          description: 'ProductHunt post, Twitter thread, LinkedIn announcement, blog post.',
          hours: 5,
          priority: 'Must-have',
          tags: ['docs'],
        },
        {
          id: 'ai-w8-4',
          title: 'Onboarding flow + first-run experience',
          description: 'Interactive tutorial, sample data, "what to do next" checklist.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['ui'],
        },
        {
          id: 'ai-w8-5',
          title: 'Set up customer support (Resend + Intercom)',
          description: 'Transactional emails (welcome, payment, usage alerts) + help widget.',
          hours: 4,
          priority: 'Polish',
          tags: ['setup'],
        },
      ],
    },
  ],
}

// ---------------- Full-Stack Mobile/Web App (6 weeks) ----------------
const fullStackRoadmap: RoadmapTemplate = {
  duration: 6,
  totalHours: 0,
  weeks: [
    {
      week: 1,
      title: 'Foundation',
      goal: 'Project setup, auth, and basic shell — deployable skeleton.',
      tasks: [
        {
          id: 'fs-w1-1',
          title: 'Scaffold Next.js + React Native monorepo',
          description: 'Set up Turborepo with shared packages (ui, types, utils).',
          hours: 4,
          priority: 'Must-have',
          tags: ['setup'],
        },
        {
          id: 'fs-w1-2',
          title: 'Configure Supabase + Auth',
          description: 'Email OTP, Google OAuth, Apple Sign-In (for iOS).',
          hours: 6,
          priority: 'Must-have',
          tags: ['auth', 'setup'],
        },
        {
          id: 'fs-w1-3',
          title: 'Build landing page + sign-in screens',
          description: 'Responsive landing page, mobile sign-in screen with biometric support.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'fs-w1-4',
          title: 'Set up CI/CD (GitHub Actions + EAS)',
          description: 'Lint, test, preview deploys. EAS Build for mobile.',
          hours: 4,
          priority: 'Nice-to-have',
          tags: ['deployment'],
        },
      ],
    },
    {
      week: 2,
      title: 'Core Data Layer',
      goal: 'Database schema, ORM/API, and offline-first sync for mobile.',
      tasks: [
        {
          id: 'fs-w2-1',
          title: 'Design schema + RLS policies',
          description: 'User profiles, main entity, RLS for multi-tenancy.',
          hours: 6,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'fs-w2-2',
          title: 'Build API routes + validation',
          description: 'REST or tRPC endpoints with Zod schemas.',
          hours: 8,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'fs-w2-3',
          title: 'Mobile offline cache (WatermelonDB or RxDB)',
          description: 'Local-first storage with background sync to Supabase.',
          hours: 8,
          priority: 'Nice-to-have',
          tags: ['database'],
        },
        {
          id: 'fs-w2-4',
          title: 'Build list + detail screens (web + mobile)',
          description: 'CRUD UI with optimistic updates.',
          hours: 10,
          priority: 'Must-have',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 3,
      title: 'User Experience',
      goal: 'Forms, search, filters, and the core value feature working end-to-end.',
      tasks: [
        {
          id: 'fs-w3-1',
          title: 'Build complex forms (multi-step, file upload)',
          description: 'React Hook Form + Zod, file upload to Supabase Storage.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'fs-w3-2',
          title: 'Implement search + filters',
          description: 'Full-text search with Postgres tsvector; filter UI with URL state.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ui', 'api'],
        },
        {
          id: 'fs-w3-3',
          title: 'Push notifications (Expo)',
          description: 'Configure FCM/APNs, send transactional push from backend.',
          hours: 5,
          priority: 'Nice-to-have',
          tags: ['setup'],
        },
        {
          id: 'fs-w3-4',
          title: 'Add design system (shadcn/ui + NativeWind)',
          description: 'Reusable components: buttons, inputs, modals, toasts.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 4,
      title: 'Payments & Subscriptions',
      goal: 'Razorpay integration with subscription plans and a free trial.',
      tasks: [
        {
          id: 'fs-w4-1',
          title: 'Razorpay account + KYC',
          description: 'Complete onboarding, get API keys, configure webhooks.',
          hours: 3,
          priority: 'Must-have',
          tags: ['payment', 'setup'],
        },
        {
          id: 'fs-w4-2',
          title: 'Build pricing page + checkout',
          description: 'Mobile-friendly pricing, Razorpay checkout integration.',
          hours: 8,
          priority: 'Must-have',
          tags: ['payment', 'ui'],
        },
        {
          id: 'fs-w4-3',
          title: 'Webhook handling + plan enforcement',
          description: 'Verify signatures, update DB on events, gate features by plan.',
          hours: 5,
          priority: 'Must-have',
          tags: ['payment', 'api'],
        },
        {
          id: 'fs-w4-4',
          title: 'In-app purchase for mobile (RevenueCat)',
          description: 'Bridge Razorpay web with App Store / Play Store billing for mobile.',
          hours: 8,
          priority: 'Nice-to-have',
          tags: ['payment'],
        },
      ],
    },
    {
      week: 5,
      title: 'Polish & Analytics',
      goal: 'Empty states, error handling, analytics, and performance pass.',
      tasks: [
        {
          id: 'fs-w5-1',
          title: 'Empty states + onboarding',
          description: 'First-run experience, sample data, helpful tooltips.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'fs-w5-2',
          title: 'PostHog integration + key funnels',
          description: 'Track signups, activations, conversions. Build 3 funnels.',
          hours: 4,
          priority: 'Must-have',
          tags: ['analytics'],
        },
        {
          id: 'fs-w5-3',
          title: 'Sentry error tracking',
          description: 'Wire Sentry to web + mobile. Configure release tracking.',
          hours: 3,
          priority: 'Must-have',
          tags: ['analytics'],
        },
        {
          id: 'fs-w5-4',
          title: 'Performance pass',
          description: 'Lighthouse 90+, mobile app size < 50MB, fast cold start.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['testing'],
        },
        {
          id: 'fs-w5-5',
          title: 'Internationalization (i18n)',
          description: 'Multi-language support if targeting non-English markets.',
          hours: 5,
          priority: 'Polish',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 6,
      title: 'Launch',
      goal: 'Production deploy, app store submission, and launch.',
      tasks: [
        {
          id: 'fs-w6-1',
          title: 'Production deploy (web)',
          description: 'Vercel production, custom domain, env vars, CDN config.',
          hours: 3,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'fs-w6-2',
          title: 'App store submission (iOS + Android)',
          description: 'App Store Connect + Play Console, screenshots, listing.',
          hours: 8,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'fs-w6-3',
          title: 'E2E tests for critical flows',
          description: 'Playwright for web, Maestro for mobile. Sign up → first value moment.',
          hours: 6,
          priority: 'Must-have',
          tags: ['testing'],
        },
        {
          id: 'fs-w6-4',
          title: 'Launch content + ProductHunt',
          description: 'Launch page, social posts, influencer outreach.',
          hours: 5,
          priority: 'Must-have',
          tags: ['docs'],
        },
        {
          id: 'fs-w6-5',
          title: 'Support system (Resend + Crisp)',
          description: 'Transactional emails + in-app chat widget.',
          hours: 4,
          priority: 'Nice-to-have',
          tags: ['setup'],
        },
      ],
    },
  ],
}

// ---------------- Real-time Analytics Dashboard (7 weeks) ----------------
const realtimeRoadmap: RoadmapTemplate = {
  duration: 7,
  totalHours: 0,
  weeks: [
    {
      week: 1,
      title: 'Data Pipeline Setup',
      goal: 'Set up the backend ingestion pipeline and time-series storage.',
      tasks: [
        {
          id: 'rt-w1-1',
          title: 'Provision TimescaleDB (Supabase or self-host)',
          description: 'Create hypertable, configure continuous aggregates.',
          hours: 5,
          priority: 'Must-have',
          tags: ['database', 'setup'],
        },
        {
          id: 'rt-w1-2',
          title: 'Build event ingestion API',
          description: 'POST /events endpoint with batching, validation, and idempotency.',
          hours: 6,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'rt-w1-3',
          title: 'Set up Redis for caching + pub/sub',
          description: 'Provision Redis (Upstash or Railway), define key schemas.',
          hours: 3,
          priority: 'Must-have',
          tags: ['database', 'setup'],
        },
        {
          id: 'rt-w1-4',
          title: 'Auth + tenant isolation',
          description: 'Multi-tenant schema with RLS or app-level guards.',
          hours: 5,
          priority: 'Must-have',
          tags: ['auth', 'database'],
        },
      ],
    },
    {
      week: 2,
      title: 'WebSocket Layer',
      goal: 'Real-time updates via WebSockets with backpressure handling.',
      tasks: [
        {
          id: 'rt-w2-1',
          title: 'Set up WebSocket server (Go or Node)',
          description: 'Connection auth, room/channel pattern, Redis pub/sub bridge.',
          hours: 8,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'rt-w2-2',
          title: 'Client-side WebSocket hook',
          description: 'Reconnect logic, message queue, optimistic UI updates.',
          hours: 5,
          priority: 'Must-have',
          tags: ['ui', 'api'],
        },
        {
          id: 'rt-w2-3',
          title: 'Implement horizontal scaling',
          description: 'Sticky sessions, Redis adapter for cross-node pub/sub.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['api', 'deployment'],
        },
        {
          id: 'rt-w2-4',
          title: 'Rate limiting + DDoS protection',
          description: 'Per-tenant rate limits, connection caps, anomaly detection.',
          hours: 4,
          priority: 'Must-have',
          tags: ['api'],
        },
      ],
    },
    {
      week: 3,
      title: 'Chart Library & UI',
      goal: 'Reusable chart components for line, bar, area, and heatmap visualizations.',
      tasks: [
        {
          id: 'rt-w3-1',
          title: 'Set up ECharts or D3.js',
          description: 'Configure theming, real-time data binding, performance mode.',
          hours: 6,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'rt-w3-2',
          title: 'Build core chart components',
          description: 'Time series, bar, pie, gauge, heatmap. All with loading states.',
          hours: 10,
          priority: 'Must-have',
          tags: ['ui'],
        },
        {
          id: 'rt-w3-3',
          title: 'Dashboard layout + grid system',
          description: 'Drag-and-drop dashboard builder (react-grid-layout).',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['ui'],
        },
        {
          id: 'rt-w3-4',
          title: 'Time range selector + auto-refresh',
          description: 'Preset ranges (1h, 24h, 7d) + custom range picker.',
          hours: 4,
          priority: 'Must-have',
          tags: ['ui'],
        },
      ],
    },
    {
      week: 4,
      title: 'Query Engine',
      goal: 'Build the query layer that aggregates events into dashboard data.',
      tasks: [
        {
          id: 'rt-w4-1',
          title: 'Aggregation queries (SQL + time_bucket)',
          description: 'Count, sum, avg, percentiles grouped by time bucket.',
          hours: 6,
          priority: 'Must-have',
          tags: ['database', 'api'],
        },
        {
          id: 'rt-w4-2',
          title: 'Query API with caching',
          description: 'POST /query endpoint. Cache hot queries in Redis (60s TTL).',
          hours: 6,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'rt-w4-3',
          title: 'Custom metric builder (UI)',
          description: 'Form to define metrics: source, filter, group by, aggregation.',
          hours: 8,
          priority: 'Nice-to-have',
          tags: ['ui'],
        },
        {
          id: 'rt-w4-4',
          title: 'Alerting system',
          description: 'Threshold-based alerts → email (Resend) and webhook.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['api', 'setup'],
        },
      ],
    },
    {
      week: 5,
      title: 'Performance & Scale',
      goal: 'Optimize for high event volumes (1M+ events/day).',
      tasks: [
        {
          id: 'rt-w5-1',
          title: 'Implement data compression + downsampling',
          description: 'Store raw + 1min/1hour/1day rollups. Use continuous aggregates.',
          hours: 6,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'rt-w5-2',
          title: 'Add CDN for static assets + dashboards',
          description: 'Cloudflare in front of dashboard UI. Cache public dashboards.',
          hours: 3,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'rt-w5-3',
          title: 'Load test with k6',
          description: 'Simulate 10K concurrent WebSocket connections, 50K events/sec.',
          hours: 5,
          priority: 'Must-have',
          tags: ['testing'],
        },
        {
          id: 'rt-w5-4',
          title: 'Database query optimization',
          description: 'EXPLAIN ANALYZE slow queries. Add missing indexes.',
          hours: 4,
          priority: 'Must-have',
          tags: ['database'],
        },
      ],
    },
    {
      week: 6,
      title: 'Auth, Billing & Sharing',
      goal: 'User accounts, plan-based limits, and shareable dashboard links.',
      tasks: [
        {
          id: 'rt-w6-1',
          title: 'Multi-tenant auth (Clerk or Supabase)',
          description: 'Org support, role-based access (owner/admin/viewer).',
          hours: 6,
          priority: 'Must-have',
          tags: ['auth'],
        },
        {
          id: 'rt-w6-2',
          title: 'Razorpay subscriptions with usage-based add-on',
          description: 'Plan limits on events/month + dashboards count.',
          hours: 8,
          priority: 'Must-have',
          tags: ['payment'],
        },
        {
          id: 'rt-w6-3',
          title: 'Public dashboard sharing',
          description: 'Generate signed URLs with optional password protection.',
          hours: 5,
          priority: 'Nice-to-have',
          tags: ['ui', 'api'],
        },
        {
          id: 'rt-w6-4',
          title: 'Team workspace + permissions',
          description: 'Invite users, assign roles, audit log.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['auth', 'ui'],
        },
      ],
    },
    {
      week: 7,
      title: 'Launch',
      goal: 'Production deploy, monitoring, and beta launch.',
      tasks: [
        {
          id: 'rt-w7-1',
          title: 'Production deploy (Railway + S3)',
          description: 'Multi-region setup, environment parity, secrets management.',
          hours: 5,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'rt-w7-2',
          title: 'Monitoring + alerting',
          description: 'Sentry, PostHog, uptime checks, PagerDuty for incidents.',
          hours: 4,
          priority: 'Must-have',
          tags: ['analytics'],
        },
        {
          id: 'rt-w7-3',
          title: 'Documentation + SDK',
          description: 'JS/Python SDKs for sending events. API docs with examples.',
          hours: 8,
          priority: 'Must-have',
          tags: ['docs'],
        },
        {
          id: 'rt-w7-4',
          title: 'Beta launch (50 design partners)',
          description: 'Outreach, onboarding, feedback collection, iteration.',
          hours: 10,
          priority: 'Must-have',
          tags: ['docs'],
        },
      ],
    },
  ],
}

// ---------------- High-Throughput API Service (5 weeks) ----------------
const apiRoadmap: RoadmapTemplate = {
  duration: 5,
  totalHours: 0,
  weeks: [
    {
      week: 1,
      title: 'API Skeleton & Auth',
      goal: 'Bare API with auth, request validation, and OpenAPI spec.',
      tasks: [
        {
          id: 'api-w1-1',
          title: 'Choose stack: FastAPI or Rust (Axum/Actix)',
          description: 'Set up project structure, dependency management, Docker.',
          hours: 4,
          priority: 'Must-have',
          tags: ['setup'],
        },
        {
          id: 'api-w1-2',
          title: 'Implement JWT/API key auth',
          description: 'JWT for users, API keys for service-to-service. Scope-based permissions.',
          hours: 5,
          priority: 'Must-have',
          tags: ['auth', 'api'],
        },
        {
          id: 'api-w1-3',
          title: 'Request validation + error handling',
          description: 'Pydantic/Zod schemas, standard error responses (RFC 7807).',
          hours: 4,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'api-w1-4',
          title: 'Generate OpenAPI spec',
          description: 'Auto-generated docs at /docs. Export spec.json for clients.',
          hours: 2,
          priority: 'Must-have',
          tags: ['docs', 'api'],
        },
        {
          id: 'api-w1-5',
          title: 'Set up CI/CD',
          description: 'GitHub Actions: lint, test, build Docker image, deploy to staging.',
          hours: 4,
          priority: 'Nice-to-have',
          tags: ['deployment'],
        },
      ],
    },
    {
      week: 2,
      title: 'Database & Caching',
      goal: 'Persistent storage with query patterns tuned for high throughput.',
      tasks: [
        {
          id: 'api-w2-1',
          title: 'Schema design (Postgres + indexes)',
          description: 'Identify hot queries. Add partial/covering indexes. EXPLAIN ANALYZE.',
          hours: 6,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'api-w2-2',
          title: 'Connection pooling (PgBouncer)',
          description: 'Pool at least 10x expected concurrent connections.',
          hours: 3,
          priority: 'Must-have',
          tags: ['database', 'deployment'],
        },
        {
          id: 'api-w2-3',
          title: 'Redis caching layer',
          description: 'Cache-aside pattern for hot reads. TTL + invalidation strategy.',
          hours: 5,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'api-w2-4',
          title: 'Database migrations',
          description: 'Versioned migrations with rollback support (Alembic, sqlx, etc.).',
          hours: 3,
          priority: 'Must-have',
          tags: ['database'],
        },
        {
          id: 'api-w2-5',
          title: 'Background jobs (queue)',
          description: 'Sidekiq/Arq/Celery for async work. Dead letter queue.',
          hours: 5,
          priority: 'Nice-to-have',
          tags: ['api'],
        },
      ],
    },
    {
      week: 3,
      title: 'Core Endpoints',
      goal: 'Implement the main API surface with full CRUD + business logic.',
      tasks: [
        {
          id: 'api-w3-1',
          title: 'Build core endpoints',
          description: 'CRUD + 2-3 key business endpoints. Cursor-based pagination.',
          hours: 12,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'api-w3-2',
          title: 'Implement idempotency keys',
          description: 'POST endpoints accept Idempotency-Key header to dedupe retries.',
          hours: 4,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'api-w3-3',
          title: 'Webhook system',
          description: 'Outbound webhooks for events. Signature verification + retry.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['api'],
        },
        {
          id: 'api-w3-4',
          title: 'SDK generation from OpenAPI',
          description: 'Auto-generate JS/Python/Go SDKs. Publish to npm/PyPI.',
          hours: 6,
          priority: 'Nice-to-have',
          tags: ['docs', 'api'],
        },
      ],
    },
    {
      week: 4,
      title: 'Reliability & Security',
      goal: 'Rate limiting, observability, and security hardening.',
      tasks: [
        {
          id: 'api-w4-1',
          title: 'Rate limiting (token bucket per API key)',
          description: 'Per-key limits (req/sec, req/day), burst allowance, 429 responses.',
          hours: 5,
          priority: 'Must-have',
          tags: ['api'],
        },
        {
          id: 'api-w4-2',
          title: 'Structured logging + tracing',
          description: 'JSON logs, OpenTelemetry traces, request ID propagation.',
          hours: 4,
          priority: 'Must-have',
          tags: ['analytics'],
        },
        {
          id: 'api-w4-3',
          title: 'Metrics (Prometheus or hosted)',
          description: 'RED metrics (Rate, Errors, Duration) + business KPIs.',
          hours: 3,
          priority: 'Must-have',
          tags: ['analytics'],
        },
        {
          id: 'api-w4-4',
          title: 'Security audit (OWASP API Top 10)',
          description: 'Broken auth, excessive data exposure, mass assignment, rate limits.',
          hours: 5,
          priority: 'Must-have',
          tags: ['testing'],
        },
        {
          id: 'api-w4-5',
          title: 'Load testing (k6 or Locust)',
          description: 'Simulate 5x expected peak load. Find bottlenecks.',
          hours: 4,
          priority: 'Must-have',
          tags: ['testing'],
        },
      ],
    },
    {
      week: 5,
      title: 'Launch & Monetization',
      goal: 'Production deploy, usage-based billing, and developer onboarding.',
      tasks: [
        {
          id: 'api-w5-1',
          title: 'Production deploy (AWS ECS or Railway)',
          description: 'Auto-scaling, health checks, zero-downtime deploys.',
          hours: 5,
          priority: 'Must-have',
          tags: ['deployment'],
        },
        {
          id: 'api-w5-2',
          title: 'Usage-based billing (Razorpay + metering)',
          description: 'Meter API calls, bill monthly, soft/hard limits per plan.',
          hours: 8,
          priority: 'Must-have',
          tags: ['payment'],
        },
        {
          id: 'api-w5-3',
          title: 'Developer dashboard',
          description: 'API key management, usage charts, billing, docs link.',
          hours: 8,
          priority: 'Must-have',
          tags: ['ui', 'payment'],
        },
        {
          id: 'api-w5-4',
          title: 'Quickstart + tutorials',
          description: '5-min quickstart in JS, Python, Go, cURL. Interactive playground.',
          hours: 6,
          priority: 'Must-have',
          tags: ['docs'],
        },
        {
          id: 'api-w5-5',
          title: 'Status page + incident response',
          description: 'Public status page (Better Uptime), incident runbook, comms templates.',
          hours: 3,
          priority: 'Nice-to-have',
          tags: ['analytics'],
        },
      ],
    },
  ],
}

// ---------------- Lookup ----------------

const ROADMAPS: Record<StartupCategory, RoadmapTemplate> = {
  'AI Agent SaaS': aiAgentRoadmap,
  'Full-Stack Mobile/Web App': fullStackRoadmap,
  'Real-time Analytics Dashboard': realtimeRoadmap,
  'High-Throughput API Service': apiRoadmap,
}

// Compute totals
Object.values(ROADMAPS).forEach((roadmap) => {
  roadmap.totalHours = roadmap.weeks.reduce(
    (sum, week) => sum + week.tasks.reduce((s, t) => s + t.hours, 0),
    0,
  )
})

export function getRoadmap(category: StartupCategory): RoadmapTemplate {
  return ROADMAPS[category]
}

export function getRoadmapStats(roadmap: RoadmapTemplate) {
  const totalTasks = roadmap.weeks.reduce(
    (sum, week) => sum + week.tasks.length,
    0,
  )
  const mustHave = roadmap.weeks.reduce(
    (sum, week) =>
      sum + week.tasks.filter((t) => t.priority === 'Must-have').length,
    0,
  )
  const nice = roadmap.weeks.reduce(
    (sum, week) =>
      sum + week.tasks.filter((t) => t.priority === 'Nice-to-have').length,
    0,
  )
  const polish = roadmap.weeks.reduce(
    (sum, week) =>
      sum + week.tasks.filter((t) => t.priority === 'Polish').length,
    0,
  )
  return { totalTasks, mustHave, nice, polish, totalHours: roadmap.totalHours }
}

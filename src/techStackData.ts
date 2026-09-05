// Types and interfaces for the dynamic tech stack recommendations

export type LearningCurve = 'Beginner' | 'Intermediate' | 'Advanced'

export type CostTier = 'Free' | 'Low' | 'Medium' | 'High' | 'Enterprise'

export type UserScale = '1K' | '10K' | '100K' | '1M'

export type StartupCategory =
  | 'AI Agent SaaS'
  | 'Real-time Analytics Dashboard'
  | 'Full-Stack Mobile/Web App'
  | 'High-Throughput API Service'

export interface TechRecommendation {
  name: string
  description: string
  pros: string[]
  cons: string[]
  learningCurve: LearningCurve
  freeTier: string
  paidTier: string
  costTier: CostTier
  indiaNote?: string
  bestFor: StartupCategory[]
  scale: UserScale[]
  url?: string
}

export interface TechCategory {
  id: string
  title: string
  icon: string
  description: string
  options: TechRecommendation[]
}

// AI / ML Tools
const aiMlTools: TechRecommendation[] = [
  {
    name: 'Hugging Face',
    description:
      'Open-source hub for pre-trained ML models. Run inference via Inference API or self-host Transformers.',
    pros: [
      'Massive model library (NLP, vision, audio)',
      'Free Inference API tier available',
      'Strong community and documentation',
      'Works well with LangChain',
    ],
    cons: [
      'Self-hosting large models needs GPUs',
      'Inference API rate-limited on free tier',
      'Cold-start latency for some models',
    ],
    learningCurve: 'Intermediate',
    freeTier: 'Free Inference API with rate limits',
    paidTier: '~$0.06/hour for dedicated endpoints',
    costTier: 'Low',
    indiaNote:
      'Hosted inference can be slow from India; consider self-hosting on Indian cloud regions.',
    bestFor: ['AI Agent SaaS', 'High-Throughput API Service'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://huggingface.co',
  },
  {
    name: 'LangChain',
    description:
      'Framework for building LLM-powered applications with chains, agents, retrieval, and memory.',
    pros: [
      'Standard for LLM orchestration',
      'Integrates with all major model providers',
      'LangSmith for debugging and tracing',
    ],
    cons: [
      'Rapidly evolving API can break',
      'Abstraction overhead for simple use cases',
      'Steep learning curve for advanced agents',
    ],
    learningCurve: 'Advanced',
    freeTier: 'Open-source library (free)',
    paidTier: 'LangSmith: $39/seat/month',
    costTier: 'Low',
    indiaNote:
      'Popular in Indian AI startups; lots of local community support and tutorials.',
    bestFor: ['AI Agent SaaS'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://langchain.com',
  },
  {
    name: 'Ollama',
    description:
      'Run open-source LLMs locally (Llama, Mistral, Phi) with a simple CLI. No API costs.',
    pros: [
      'Zero per-token cost after setup',
      'Full data privacy — runs on your machine',
      'Supports many open models',
      'Simple one-line install',
    ],
    cons: [
      'Requires good GPU (16GB+ VRAM for 13B models)',
      'Not horizontally scalable out of the box',
      'Slower than hosted APIs for large models',
    ],
    learningCurve: 'Intermediate',
    freeTier: 'Completely free (self-hosted)',
    paidTier: 'Infrastructure cost only (~$50–200/mo for GPU VPS)',
    costTier: 'Low',
    indiaNote:
      'Great for Indian startups to keep AI costs predictable. GPU VPS available on Indian providers like E2E Networks.',
    bestFor: ['AI Agent SaaS', 'High-Throughput API Service'],
    scale: ['1K', '10K'],
    url: 'https://ollama.com',
  },
  {
    name: 'Replicate.com',
    description:
      'Cloud API to run open-source ML models via simple HTTP calls. Pay per second of compute.',
    pros: [
      'No infrastructure to manage',
      'Thousands of community models',
      'Auto-scaling built-in',
      'Cog tool for deploying custom models',
    ],
    cons: [
      'Per-second billing can spike unexpectedly',
      'Cold starts on less popular models',
      'Less control than self-hosting',
    ],
    learningCurve: 'Beginner',
    freeTier: 'Limited free credits on signup',
    paidTier: '~$0.0001–$0.01/second depending on model',
    costTier: 'Medium',
    indiaNote:
      'No India-specific pricing; USD billing only. Useful for prototyping before scaling.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K'],
    url: 'https://replicate.com',
  },
]

// Auth & User Management
const authTools: TechRecommendation[] = [
  {
    name: 'Clerk',
    description:
      'Drop-in auth UI with social logins, MFA, organizations, and user management dashboard.',
    pros: [
      'Beautiful pre-built UI components',
      'Supports phone OTP (great for India)',
      'Built-in user management dashboard',
      'Fast integration with Next.js, React',
    ],
    cons: [
      'Pricing scales quickly with MAUs',
      'Vendor lock-in for user data',
      'Limited customization of auth flows',
    ],
    learningCurve: 'Beginner',
    freeTier: '10,000 MAUs free',
    paidTier: '$25/month + $0.02/MAU above free tier',
    costTier: 'Medium',
    indiaNote:
      'Phone OTP with Indian carriers works reliably. Popular with Indian SaaS founders.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App', 'Real-time Analytics Dashboard'],
    scale: ['1K', '10K', '100K'],
    url: 'https://clerk.com',
  },
  {
    name: 'Supabase Auth',
    description:
      'Open-source Firebase alternative. Auth + Postgres + storage + realtime in one platform.',
    pros: [
      'Open-source (self-host if needed)',
      'Tight integration with Postgres RLS',
      'Generous free tier',
      'Row-level security for fine-grained access',
    ],
    cons: [
      'Auth UI requires more setup than Clerk',
      'Self-hosting needs DevOps knowledge',
      'Less polished than Firebase in some areas',
    ],
    learningCurve: 'Intermediate',
    freeTier: '50,000 MAUs + 500MB database',
    paidTier: '$25/month Pro plan',
    costTier: 'Low',
    indiaNote:
      'Bangalore-based company; excellent support and documentation in Indian context. INR billing available.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App', 'Real-time Analytics Dashboard'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://supabase.com',
  },
  {
    name: 'Firebase Auth',
    description:
      'Google-backed auth service with email, social, phone OTP, and anonymous sign-in.',
    pros: [
      'Battle-tested at massive scale',
      'Phone OTP works globally',
      'Tight integration with Google Cloud',
      'Free Spark tier is generous',
    ],
    cons: [
      'NoSQL Firestore can limit complex queries',
      'Vendor lock-in to Google Cloud',
      'Pricing can spike with growth',
    ],
    learningCurve: 'Beginner',
    freeTier: '50,000 verifications/month',
    paidTier: 'Blaze plan: $0.006/verification',
    costTier: 'Medium',
    indiaNote:
      'Phone OTP reliable in India. INR billing on Google Cloud India region available.',
    bestFor: ['Full-Stack Mobile/Web App', 'Real-time Analytics Dashboard'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://firebase.google.com',
  },
]

// Payment Gateways
const paymentTools: TechRecommendation[] = [
  {
    name: 'Razorpay',
    description:
      'India-focused payment gateway supporting UPI, cards, netbanking, wallets, and EMI.',
    pros: [
      'Best UPI support in India',
      'Instant settlements available',
      'Built-in subscriptions and invoicing',
      'No setup or annual fees',
    ],
    cons: [
      'Only works for India-based businesses',
      '2% fee on credit cards',
      'KYC can take 3–7 days',
    ],
    learningCurve: 'Beginner',
    freeTier: 'No setup fee; pay per transaction',
    paidTier: '2% per transaction (cards); 0% on UPI',
    costTier: 'Low',
    indiaNote:
      '🇮🇳 Best choice for Indian startups. Supports UPI, RuPay, and all Indian payment methods. INR native.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App', 'Real-time Analytics Dashboard'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://razorpay.com',
  },
  {
    name: 'Stripe',
    description:
      'Global payment platform with excellent developer experience and 100+ payment methods.',
    pros: [
      'Best-in-class API and documentation',
      'Supports 135+ currencies',
      'Stripe Atlas for company incorporation',
      'Advanced fraud protection',
    ],
    cons: [
      'UPI support added recently (less mature)',
      'India operations launched 2021 — newer market',
      '2.9% + ₹2 per domestic transaction',
    ],
    learningCurve: 'Beginner',
    freeTier: 'No monthly fee',
    paidTier: '2.9% + ₹2 per transaction (India)',
    costTier: 'Medium',
    indiaNote:
      'Use Razorpay for UPI-heavy products. Choose Stripe if selling globally or need Atlas incorporation.',
    bestFor: ['AI Agent SaaS', 'High-Throughput API Service'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://stripe.com',
  },
  {
    name: 'PhonePe Payment Gateway',
    description:
      'UPI-focused payment gateway from PhonePe. Strong UPI acceptance and instant settlements.',
    pros: [
      'Zero charges on UPI transactions',
      'Direct PhonePe app integration',
      'Instant settlement for verified merchants',
      'Lowest transaction fees in India',
    ],
    cons: [
      'Limited to UPI primarily',
      'No international payments',
      'Newer gateway — fewer integrations',
    ],
    learningCurve: 'Beginner',
    freeTier: 'Free for UPI; no setup fee',
    paidTier: '0% UPI; competitive rates for cards',
    costTier: 'Low',
    indiaNote:
      '🇮🇳 Excellent for UPI-first products targeting Indian consumers. Limited documentation in English.',
    bestFor: ['Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://business.phonepe.com',
  },
]

// Hosting & Deployment
const hostingTools: TechRecommendation[] = [
  {
    name: 'Vercel',
    description:
      'Cloud platform built for Next.js. Edge functions, serverless, and zero-config deployments.',
    pros: [
      'Best Next.js DX in the industry',
      'Automatic HTTPS and CDN',
      'Edge functions for low latency',
      'Free SSL and custom domains',
    ],
    cons: [
      'Expensive at scale (bandwidth charges)',
      'Limited to Vercel-friendly frameworks',
      'Cold starts on serverless functions',
    ],
    learningCurve: 'Beginner',
    freeTier: '100GB bandwidth, 100k function invocations',
    paidTier: '$20/month Pro plan + usage',
    costTier: 'Medium',
    indiaNote:
      'Edge network has limited India presence; consider self-hosting for low latency in India.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K'],
    url: 'https://vercel.com',
  },
  {
    name: 'Railway',
    description:
      'Simple PaaS for deploying any language or framework. Postgres, Redis, and services in one place.',
    pros: [
      'One-click Postgres and Redis',
      'No cold starts (always-on)',
      'Simple pricing ($5 trial + usage)',
      'Supports any language/framework',
    ],
    cons: [
      'Limited free tier (now $5 trial)',
      'No edge network — single region',
      'Can get expensive at high traffic',
    ],
    learningCurve: 'Beginner',
    freeTier: '$5 trial credit (no permanent free tier)',
    paidTier: '~$5–50/month typical for small apps',
    costTier: 'Low',
    indiaNote:
      'Good for Indian startups — predictable pricing, supports INR payment via card.',
    bestFor: ['AI Agent SaaS', 'High-Throughput API Service', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K'],
    url: 'https://railway.app',
  },
  {
    name: 'Render',
    description:
      'Unified cloud platform for web services, databases, and cron jobs. Heroku alternative.',
    pros: [
      'Free tier for web services',
      'Managed Postgres with backups',
      'Auto-deploys from Git',
      'Simple pricing model',
    ],
    cons: [
      'Slower deploys than competitors',
      'Free tier services sleep after 15min',
      'Limited regions (no India region yet)',
    ],
    learningCurve: 'Beginner',
    freeTier: 'Free web services (with sleep)',
    paidTier: '$7/month per service + usage',
    costTier: 'Low',
    indiaNote:
      'No India region — may add 100–200ms latency for Indian users.',
    bestFor: ['Full-Stack Mobile/Web App', 'Real-time Analytics Dashboard'],
    scale: ['1K', '10K', '100K'],
    url: 'https://render.com',
  },
  {
    name: 'AWS Lightsail',
    description:
      'Simplified AWS for predictable low-cost VPS instances. Good for self-hosted stacks.',
    pros: [
      'Predictable monthly pricing',
      'Full control of the server',
      'Free static IP and snapshots',
      'Easy migration to full AWS',
    ],
    cons: [
      'Manual scaling required',
      'No built-in CDN (separate charge)',
      'Requires Linux/server management',
    ],
    learningCurve: 'Intermediate',
    freeTier: '3 months free (up to $100)',
    paidTier: '$3.50–$160/month per instance',
    costTier: 'Low',
    indiaNote:
      '🇮🇳 AWS Mumbai region available — lowest latency for Indian users. Great for self-hosting Ollama.',
    bestFor: ['High-Throughput API Service', 'AI Agent SaaS'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://aws.amazon.com/lightsail',
  },
]

// Monitoring & Analytics
const monitoringTools: TechRecommendation[] = [
  {
    name: 'Sentry',
    description:
      'Error tracking and performance monitoring for frontend and backend applications.',
    pros: [
      'Best-in-class error tracking',
      'Source maps and release tracking',
      'Performance monitoring included',
      'Open-source (self-host possible)',
    ],
    cons: [
      'Free tier limited to 5K events/month',
      'Can get noisy without good filtering',
      'Pricing scales with events',
    ],
    learningCurve: 'Beginner',
    freeTier: '5,000 events/month',
    paidTier: '$26/month Team plan',
    costTier: 'Medium',
    indiaNote:
      'Standard in Indian SaaS stack. No India-specific pricing — billed in USD.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App', 'High-Throughput API Service'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://sentry.io',
  },
  {
    name: 'PostHog',
    description:
      'Open-source product analytics with session replay, feature flags, and A/B testing.',
    pros: [
      'All-in-one (analytics + replay + flags)',
      'Generous free tier (1M events)',
      'Open-source and self-hostable',
      'EU/US data residency options',
    ],
    cons: [
      'Can be heavy on the browser',
      'Self-hosting requires Postgres',
      'Newer than competitors (less mature)',
    ],
    learningCurve: 'Intermediate',
    freeTier: '1M events/month + 5k replays',
    paidTier: '$0.00031/event after free tier',
    costTier: 'Low',
    indiaNote:
      'Popular with Indian indie hackers. Open-source model appeals to cost-conscious founders.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://posthog.com',
  },
  {
    name: 'Plausible',
    description:
      'Privacy-friendly Google Analytics alternative. Lightweight script, no cookies, GDPR-ready.',
    pros: [
      'Cookie-less and privacy-first',
      'Single small script (1KB)',
      'No cookie banners needed',
      'Simple, beautiful dashboard',
    ],
    cons: [
      'Limited advanced features (no funnels)',
      'No raw event data export',
      'Subscription-based pricing',
    ],
    learningCurve: 'Beginner',
    freeTier: '30-day trial (no permanent free tier)',
    paidTier: '$9/month for 10k pageviews',
    costTier: 'Low',
    indiaNote:
      'Great for India — no cookie consent popup needed under DPDP Act. Saves compliance work.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://plausible.io',
  },
]

// Communication
const communicationTools: TechRecommendation[] = [
  {
    name: 'Resend',
    description:
      'Modern email API built on React Email. Excellent developer experience and reliable delivery.',
    pros: [
      'React Email for templating',
      'Excellent DX and documentation',
      'Good deliverability out of the box',
      'Free tier for prototyping',
    ],
    cons: [
      'Newer service (less battle-tested)',
      'Limited advanced features (no marketing automation)',
      'USD pricing only',
    ],
    learningCurve: 'Beginner',
    freeTier: '3,000 emails/month, 100/day',
    paidTier: '$20/month for 50k emails',
    costTier: 'Low',
    indiaNote:
      'Works well for Indian startups sending transactional email. No India-specific compliance issues.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://resend.com',
  },
  {
    name: 'Twilio',
    description:
      'Cloud communications platform for SMS, voice, WhatsApp, and email APIs.',
    pros: [
      'Most reliable SMS provider globally',
      'WhatsApp Business API support',
      'Excellent documentation',
      'Scales to billions of messages',
    ],
    cons: [
      'Expensive (~$0.05–0.08 per SMS in India)',
      'Complex pricing for WhatsApp',
      'Verification process for new accounts',
    ],
    learningCurve: 'Intermediate',
    freeTier: 'Trial credit on signup',
    paidTier: '₹0.50–0.65 per SMS in India',
    costTier: 'Medium',
    indiaNote:
      '🇮🇳 Reliable SMS delivery in India. Use DLT-registered templates as required by TRAI.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['1K', '10K', '100K', '1M'],
    url: 'https://twilio.com',
  },
  {
    name: 'Sendbird',
    description:
      'In-app chat and messaging SDK with voice, video, and push notifications.',
    pros: [
      'Drop-in chat UI components',
      'Supports voice and video calls',
      'Pre-built moderation tools',
      'Scales to millions of users',
    ],
    cons: [
      'Expensive for early-stage startups',
      'Free tier only 1,000 MAUs',
      'Limited customization of UI',
    ],
    learningCurve: 'Intermediate',
    freeTier: '1,000 MAUs (limited features)',
    paidTier: 'From $399/month',
    costTier: 'High',
    indiaNote:
      'Used by Indian social and edtech apps. Premium pricing limits early adoption.',
    bestFor: ['AI Agent SaaS', 'Full-Stack Mobile/Web App'],
    scale: ['10K', '100K', '1M'],
    url: 'https://sendbird.com',
  },
]

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML Tools',
    icon: '🤖',
    description: 'Models, frameworks, and inference platforms for AI-powered features.',
    options: aiMlTools,
  },
  {
    id: 'auth',
    title: 'Auth & User Management',
    icon: '🔐',
    description: 'Authentication, authorization, and user management services.',
    options: authTools,
  },
  {
    id: 'payments',
    title: 'Payment Gateways',
    icon: '💳',
    description: 'Accept payments online with India-specific and global gateways.',
    options: paymentTools,
  },
  {
    id: 'hosting',
    title: 'Hosting & Deployment',
    icon: '☁️',
    description: 'Cloud platforms to deploy, scale, and serve your application.',
    options: hostingTools,
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Analytics',
    icon: '📊',
    description: 'Error tracking, performance, and product analytics tools.',
    options: monitoringTools,
  },
  {
    id: 'communication',
    title: 'Communication',
    icon: '💬',
    description: 'Email, SMS, and in-app chat for user engagement.',
    options: communicationTools,
  },
]

// Helper: get recommended options filtered by startup category and user scale
export function getRecommendations(
  category: StartupCategory,
  scale: UserScale,
): TechCategory[] {
  return TECH_CATEGORIES.map((cat) => ({
    ...cat,
    options: cat.options
      .filter((opt) => opt.bestFor.includes(category))
      .filter((opt) => opt.scale.includes(scale))
      .sort((a, b) => {
        // Prioritize India-specific and lower cost
        if (a.indiaNote && !b.indiaNote) return -1
        if (!a.indiaNote && b.indiaNote) return 1
        return 0
      }),
  })).filter((cat) => cat.options.length > 0)
}

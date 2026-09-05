import {
  TECH_CATEGORIES,
  TechRecommendation,
  StartupCategory,
  UserScale,
} from './techStackData'

export type ChatRole = 'user' | 'bot' | 'system'

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
  timestamp: number
  suggestions?: string[]
  cards?: TechRecommendation[]
  contextUsed?: {
    category?: StartupCategory
    users?: UserScale
  }
}

export interface ProjectContext {
  category: StartupCategory
  users: UserScale
  hosting: string
}

export interface BotResponse {
  text: string
  suggestions?: string[]
  cards?: TechRecommendation[]
}

// ---------------- Knowledge Base ----------------

interface KnowledgeEntry {
  keywords: string[]
  match: (q: string) => boolean
  respond: (q: string, ctx: ProjectContext) => BotResponse
}

// Safe data lookups — never throw on missing entries
function findCategory(id: string) {
  return TECH_CATEGORIES.find((c) => c.id === id)
}
function findOption(categoryId: string, name: string): TechRecommendation | null {
  return findCategory(categoryId)?.options.find((o) => o.name === name) ?? null
}

const greetings: KnowledgeEntry = {
  keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'namaste'],
  match: (q) => /^(hi|hello|hey|yo|sup|namaste)\b/i.test(q.trim()),
  respond: (_q, ctx) => ({
    text:
      `Hey! 👋 I'm your AI co-founder. I can see you're building a **${ctx.category}** ` +
      `targeting **${ctx.users}** users with **${ctx.hosting}** hosting. ` +
      `Ask me anything about your stack, costs, or India-specific tooling.`,
    suggestions: [
      'Should I use MongoDB or PostgreSQL?',
      'Best payment gateway for India?',
      'How much will this cost at scale?',
      'Compare Supabase vs Firebase',
    ],
  }),
}

const mongodbVsPostgres: KnowledgeEntry = {
  keywords: ['mongodb', 'postgres', 'sql', 'nosql', 'mongo'],
  match: (q) =>
    /mongo(db)?|postgres|sql\b|nosql/i.test(q) &&
    /(vs|or|versus|compare|choose|better|should)/i.test(q),
  respond: (_q, ctx) => {
    const railway = findOption('hosting', 'Railway')
    const cards = railway ? [railway] : []
    return {
      text:
        `Great question! For a **${ctx.category}** at **${ctx.users}** users, ` +
        `here's my take:\n\n` +
        `**PostgreSQL** is the better default for most SaaS:\n` +
        `- ACID transactions (critical for payments & user data)\n` +
        `- Structured schema prevents data corruption\n` +
        `- Better long-term scalability with partitioning\n` +
        `- Investor-friendly — VCs know it well\n\n` +
        `**MongoDB** makes sense only if:\n` +
        `- Your data is genuinely document-shaped (CMS, catalogs)\n` +
        `- You need flexible schemas from day 1\n` +
        `- You're already a Mongo shop\n\n` +
        `🇮🇳 **India tip:** Most Indian SaaS founders pick PostgreSQL. ` +
        `Easier hiring, better Supabase/Railway integrations, familiar to investors.`,
      cards,
      suggestions: [
        'How do I host PostgreSQL?',
        'What about Supabase?',
        'Show me hosting options',
      ],
    }
  },
}

const paymentIndia: KnowledgeEntry = {
  keywords: ['razorpay', 'stripe', 'payment', 'pay', 'upi', 'phonepe', 'india payment'],
  match: (q) =>
    /(razorpay|stripe|phonepe|upi|payment\s*gateway|accept\s*payment)/i.test(q),
  respond: (_q, ctx) => {
    const razorpay = findOption('payments', 'Razorpay')
    const stripe = findOption('payments', 'Stripe')
    const pickRazorpay =
      ctx.category === 'Full-Stack Mobile/Web App' ||
      /india|indian|inr|domestic/i.test(_q)

    if (pickRazorpay) {
      return {
        text:
          `For an India-first product, **Razorpay** is the clear winner 🇮🇳.\n\n` +
          `- UPI, RuPay, Net Banking — full coverage\n` +
          `- 0% on UPI, 2% on cards\n` +
          `- INR native (no conversion fees)\n` +
          `- 9-min KYC for most businesses\n\n` +
          `Use **Stripe** only if you also sell internationally. ` +
          `Pro tip: Many Indian startups start with Razorpay and add Stripe later.`,
        cards: razorpay ? [razorpay] : [],
        suggestions: [
          'Stripe vs Razorpay?',
          'How long does Razorpay KYC take?',
          'Can I use both?',
        ],
      }
    }

    return {
      text:
        `Here are the top payment gateways for your stack:\n\n` +
        `🇮🇳 **Razorpay** — Best for India (UPI-first)\n` +
        `🌍 **Stripe** — Best for global / USD billing\n` +
        `📱 **PhonePe** — Cheapest UPI option in India\n\n` +
        `Tell me where your customers are and I'll narrow it down.`,
      cards: [razorpay, stripe].filter(Boolean) as TechRecommendation[],
      suggestions: [
        'My customers are in India',
        'I sell globally',
        'How much does Razorpay cost?',
      ],
    }
  },
}

const costQuestion: KnowledgeEntry = {
  keywords: ['cost', 'price', 'expensive', 'cheap', 'budget', 'afford', 'monthly'],
  match: (q) => /(cost|price|expensive|cheap|budget|afford|monthly|bill)/i.test(q),
  respond: (_q, ctx) => {
    const base = 50
    const mults: Record<UserScale, number> = {
      '1K': 1, '10K': 2.5, '100K': 6, '1M': 15,
    }
    const currentCost = base * mults[ctx.users]
    const costAt10K = base * mults['10K']
    const costAt100K = base * mults['100K']

    return {
      text:
        `💰 **Cost estimate for ${ctx.category}:**\n\n` +
        `- **Current (${ctx.users} users):** $${currentCost}/month\n` +
        `- **At 10K users:** $${costAt10K}/month\n` +
        `- **At 100K users:** $${costAt100K}/month\n\n` +
        `**Cost optimization tips:**\n` +
        `- Use **free tiers** aggressively (Vercel, Supabase, Railway trial)\n` +
        `- Self-host **Ollama** instead of paying for OpenAI (saves $100-500/mo)\n` +
        `- 🇮🇳 Use **Razorpay** to avoid Stripe's 2.9% + ₹2 fee\n` +
        `- Pick **PostHog** over Mixpanel (open-source, cheaper)\n\n` +
        `Want a detailed breakdown by category?`,
      suggestions: [
        'Breakdown by category',
        'Cheapest hosting options',
        'Free alternatives',
      ],
    }
  },
}

const supabaseVsFirebase: KnowledgeEntry = {
  keywords: ['supabase', 'firebase', 'auth', 'authentication'],
  match: (q) => /(supabase|firebase)/i.test(q),
  respond: (_q, ctx) => {
    const supabase = findOption('auth', 'Supabase Auth')
    const firebase = findOption('auth', 'Firebase Auth')

    return {
      text:
        `**Supabase vs Firebase** for **${ctx.category}**:\n\n` +
        `**Supabase** (recommended for most):\n` +
        `- 🇮🇳 Bangalore-based, INR billing available\n` +
        `- Open-source, self-host if needed\n` +
        `- PostgreSQL under the hood (familiar SQL)\n` +
        `- Generous free tier (50K MAUs)\n\n` +
        `**Firebase** (Google ecosystem):\n` +
        `- Battle-tested at massive scale\n` +
        `- NoSQL Firestore (different mental model)\n` +
        `- Tight GCP integration\n\n` +
        `My pick: **Supabase** for ${ctx.category}. ` +
        `Better DX, open-source, and most Indian devs prefer SQL.`,
      cards: [supabase, firebase].filter(Boolean) as TechRecommendation[],
      suggestions: [
        'Is Supabase production-ready?',
        'How do I migrate from Firebase?',
        'Show me all auth options',
      ],
    }
  },
}

const hostingQuestion: KnowledgeEntry = {
  keywords: ['host', 'deploy', 'vercel', 'railway', 'render', 'aws', 'server'],
  match: (q) =>
    /(host|deploy|vercel|railway|render|aws|lightsail|where\s*to\s*host)/i.test(q),
  respond: (_q, ctx) => {
    if (ctx.hosting === 'Self-Hosted / VPS') {
      const aws = findOption('hosting', 'AWS Lightsail')
      return {
        text:
          `For self-hosting in India, **AWS Lightsail Mumbai region** is your best bet 🇮🇳.\n\n` +
          `- Predictable $3.50–$160/month pricing\n` +
          `- Full control — great for Ollama/AI workloads\n` +
          `- Free static IP and snapshots\n` +
          `- Lowest latency for Indian users\n\n` +
          `Tip: Start with $5/mo, scale up as you grow.`,
        cards: aws ? [aws] : [],
        suggestions: [
          'Compare AWS vs DigitalOcean',
          'How do I set up Ollama?',
          'Show me all hosting options',
        ],
      }
    }

    const vercel = findOption('hosting', 'Vercel')
    const railway = findOption('hosting', 'Railway')
    return {
      text:
        `Top hosting picks for **${ctx.category}**:\n\n` +
        `⚡ **Vercel** — Best for Next.js (zero config)\n` +
        `🚂 **Railway** — Best for full-stack (Postgres + app)\n` +
        `🎨 **Render** — Best free tier for side projects\n` +
        `🇮🇳 **AWS Lightsail** — Best for India region (self-host)\n\n` +
        `Your current pick: **${ctx.hosting}**. ` +
        `Want me to compare two of these?`,
      cards: [vercel, railway].filter(Boolean) as TechRecommendation[],
      suggestions: [
        'Vercel vs Railway?',
        'Best free hosting?',
        'Cheapest for India',
      ],
    }
  },
}

const aiTools: KnowledgeEntry = {
  keywords: ['ai', 'ml', 'llm', 'gpt', 'openai', 'langchain', 'ollama', 'huggingface'],
  match: (q) =>
    /(ai|llm|gpt|openai|langchain|ollama|hugging\s*face|replicate|machine\s*learning)/i.test(q),
  respond: (_q, ctx) => {
    const ollama = findOption('ai-ml', 'Ollama')
    const langchain = findOption('ai-ml', 'LangChain')
    const isHighAI = ctx.category === 'AI Agent SaaS'

    if (isHighAI) {
      return {
        text:
          `For an **AI Agent SaaS**, here's my recommended AI stack:\n\n` +
          `🧠 **Local inference:** Ollama (free, runs on your GPU)\n` +
          `🔗 **Orchestration:** LangChain (industry standard)\n` +
          `🌐 **Hugging Face:** For specialized models\n` +
          `⚡ **Replicate:** For scaling without DevOps\n\n` +
          `🇮🇳 **India tip:** Self-host Ollama on AWS Lightsail Mumbai ` +
          `to keep AI costs under ₹10K/month at 10K users.`,
        cards: [ollama, langchain].filter(Boolean) as TechRecommendation[],
        suggestions: [
          'How do I set up Ollama?',
          'LangChain vs LlamaIndex?',
          'AI cost breakdown',
        ],
      }
    }

    return {
      text:
        `AI tools for **${ctx.category}**:\n\n` +
        `- 🤗 **Hugging Face** — Pre-trained models\n` +
        `- 🔗 **LangChain** — LLM orchestration\n` +
        `- 🦙 **Ollama** — Local LLM (free)\n` +
        `- ☁️ **Replicate** — Hosted model API\n\n` +
        `Are you building an AI feature, or just using AI for a one-off task?`,
      suggestions: [
        'I need a chatbot feature',
        'I want to add AI recommendations',
        'Show me AI costs',
      ],
    }
  },
}

const scaling: KnowledgeEntry = {
  keywords: ['scale', 'scaling', 'grow', 'outgrow', 'million', 'users'],
  match: (q) => /(scale|scaling|outgrow|million|when\s*to\s*upgrade)/i.test(q),
  respond: (_q, ctx) => {
    const currentMult = { '1K': 1, '10K': 2.5, '100K': 6, '1M': 15 }[ctx.users]
    const projected = (currentMult * 50 * 12).toFixed(0)

    return {
      text:
        `📈 **Scaling projection for ${ctx.category}:**\n\n` +
        `Current: **${ctx.users}** users → $${(currentMult * 50).toFixed(0)}/mo\n` +
        `Projected annual cost at this scale: **$${projected}**\n\n` +
        `**When to upgrade hosting:**\n` +
        `- Vercel free → Pro: at ~10K users\n` +
        `- Railway trial → paid: at ~1K users\n` +
        `- Add CDN: at 100K+ users\n` +
        `- Add load balancer: at 100K+ users\n` +
        `- Multi-region: at 1M+ users\n\n` +
        `🔮 **Predictive alert:** At 25% MoM growth, you'll outgrow your current ` +
        `free tier in **~3 months**. Plan ahead!`,
      suggestions: [
        'How do I scale Vercel?',
        'Cheapest paid hosting',
        'When to add a CDN?',
      ],
    }
  },
}

const help: KnowledgeEntry = {
  keywords: ['help', 'what can you do', 'capabilities', 'features'],
  match: (q) => /(help|what\s*can\s*you|capabilities|features)/i.test(q),
  respond: () => ({
    text:
      `I'm your AI co-founder 🤖. Here's what I can help with:\n\n` +
      `📚 **Stack advice** — "Should I use MongoDB or PostgreSQL?"\n` +
      `💰 **Cost planning** — "How much will this cost at 10K users?"\n` +
      `🇮🇳 **India-specific** — Razorpay, DPDP, GST, AWS Mumbai\n` +
      `⚖️ **Comparisons** — Supabase vs Firebase, Vercel vs Railway\n` +
      `🔧 **Tool recommendations** — Auth, payments, hosting, AI\n` +
      `📈 **Scaling** — When to upgrade, cost projections\n\n` +
      `I also remember our conversation across sessions and know your ` +
      `current project context.`,
    suggestions: [
      'Should I use MongoDB or PostgreSQL?',
      'Best payment gateway for India?',
      'Compare Supabase vs Firebase',
      'How much will this cost?',
    ],
  }),
}

const roadblock: KnowledgeEntry = {
  keywords: ['stuck', 'blocker', 'problem', 'issue', 'help me', 'roadblock'],
  match: (q) => /(stuck|blocker|roadblock|help\s*me\s*with)/i.test(q),
  respond: (_q, ctx) => ({
    text:
      `Sorry you're hitting a wall! Let me help unblock you 🛠️.\n\n` +
      `To give better advice, tell me:\n` +
      `1. **What are you trying to do?** (e.g., add auth, deploy, set up payments)\n` +
      `2. **What's blocking you?** (error message? unclear docs? choice paralysis?)\n` +
      `3. **Your context:** You're building a **${ctx.category}** with ` +
      `**${ctx.users}** users on **${ctx.hosting}**.\n\n` +
      `Meanwhile, here are common unblockers I see:`,
    suggestions: [
      "I can't choose between options",
      'I have an error message',
      "I don't know where to start",
    ],
  }),
}

const knowledgeBase: KnowledgeEntry[] = [
  greetings,
  mongodbVsPostgres,
  paymentIndia,
  costQuestion,
  supabaseVsFirebase,
  hostingQuestion,
  aiTools,
  scaling,
  roadblock,
  help,
]

// ---------------- Engine ----------------

const DEFAULT_RESPONSES: BotResponse[] = [
  {
    text:
      `Hmm, I don't have a confident answer for that yet. But I can help with:\n\n` +
      `• Stack comparisons (databases, auth, hosting)\n` +
      `• Cost estimates at different scales\n` +
      `• India-specific tooling (Razorpay, DPDP, AWS Mumbai)\n` +
      `• AI/LLM stack advice\n` +
      `• Deployment and scaling questions`,
    suggestions: [
      'Should I use MongoDB or PostgreSQL?',
      'Best payment gateway for India?',
      'How much will this cost?',
      'Compare Supabase vs Firebase',
    ],
  },
]

export function generateBotResponse(
  question: string,
  ctx: ProjectContext,
): BotResponse {
  const q = question.trim()
  if (!q) {
    return DEFAULT_RESPONSES[0]
  }

  for (const entry of knowledgeBase) {
    if (entry.match(q)) {
      return entry.respond(q, ctx)
    }
  }

  return DEFAULT_RESPONSES[0]
}

export function getWelcomeMessage(ctx: ProjectContext): ChatMessage {
  return {
    id: `msg-${Date.now()}-welcome`,
    role: 'bot',
    timestamp: Date.now(),
    text:
      `👋 Hi! I'm your AI co-founder. I can see you're working on a ` +
      `**${ctx.category}** targeting **${ctx.users}** users.\n\n` +
      `Ask me anything about your stack, costs, or India-specific tooling. ` +
      `I'll remember our conversation across sessions.`,
    suggestions: [
      'Should I use MongoDB or PostgreSQL?',
      'Best payment gateway for India?',
      'How much will this cost?',
      'Compare Supabase vs Firebase',
    ],
  }
}

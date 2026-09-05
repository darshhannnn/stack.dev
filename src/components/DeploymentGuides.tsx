import { useState } from 'react'
import type { StartupCategory } from '../techStackData'

type HostingPreference = 'Cloud Serverless' | 'Self-Hosted / VPS' | 'Managed PaaS'

interface GuideSection {
  title: string
  filename: string
  language: string
  content: string
}

function getDeploymentGuides(_category: StartupCategory, hosting: HostingPreference): GuideSection[] {
  const guides: GuideSection[] = [
    {
      title: '.env.example',
      filename: '.env.example',
      language: 'bash',
      content: `# ── stack.dev — Environment Variables ──

# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...

# AI / LLM (pick one)
OPENAI_API_KEY=sk-your-key
ANTHROPIC_API_KEY=sk-ant-your-key

# Payments
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=xxx

# Monitoring
SENTRY_DSN=https://xxx@sentry.io/xxx

# Email
RESEND_API_KEY=re_xxx`,
    },
  ]

  if (hosting === 'Self-Hosted / VPS') {
    guides.push({
      title: 'Dockerfile',
      filename: 'Dockerfile',
      language: 'dockerfile',
      content: `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 appuser
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/public ./public
USER appuser
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npx", "serve", "dist", "-l", "3000"]`,
    })

    guides.push({
      title: 'docker-compose.yml',
      filename: 'docker-compose.yml',
      language: 'yaml',
      content: `version: '3.8'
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
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - app

volumes:
  pgdata:`,
    })

    guides.push({
      title: 'Nginx Config',
      filename: 'nginx.conf',
      language: 'nginx',
      content: `events {}
http {
    upstream app {
        server app:3000;
    }

    server {
        listen 80;
        server_name yourdomain.com;

        location / {
            proxy_pass http://app;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }

        # SSL (uncomment after certbot)
        # listen 443 ssl;
        # ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
        # ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    }
}`,
    })
  }

  if (hosting === 'Cloud Serverless') {
    guides.push({
      title: 'Vercel Config',
      filename: 'vercel.json',
      language: 'json',
      content: `{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "regions": ["sin1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}`,
    })
  }

  if (hosting === 'Managed PaaS') {
    guides.push({
      title: 'Railway Config',
      filename: 'railway.json',
      language: 'json',
      content: `{
  "$schema": "https://railway.com/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "healthcheckPath": "/api/health",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 3
  }
}`,
    })
  }

  guides.push({
    title: 'GitHub Actions CI/CD',
    filename: '.github/workflows/ci.yml',
    language: 'yaml',
    content: `name: CI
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
      - run: npm run build`,
  })

  return guides
}

function GuideBlock({ guide }: { guide: GuideSection }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(guide.content).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800/60 px-4 py-2.5">
        <div>
          <div className="text-sm font-medium text-slate-100">{guide.title}</div>
          <div className="text-[10px] font-mono text-slate-500">{guide.filename}</div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full border border-slate-700/60 bg-slate-900/40 px-1.5 py-0.5 text-[9px] text-slate-400">{guide.language}</span>
          <button type="button" onClick={handleCopy} className="rounded-md border border-slate-700/80 bg-slate-900/60 px-2 py-1 text-[10px] text-slate-400 transition hover:border-indigo-500/60 hover:text-indigo-200">
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="bg-slate-950/80 p-3 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto max-h-[400px] overflow-y-auto">
        <pre className="whitespace-pre">{guide.content}</pre>
      </div>
    </div>
  )
}

export function DeploymentGuides({ category, hosting }: { category: StartupCategory; hosting: HostingPreference }) {
  const guides = getDeploymentGuides(category, hosting)

  return (
    <div className="space-y-4">
      <div className="glass rounded-xl p-4 mb-2">
        <h3 className="text-sm font-semibold text-slate-100">Deployment Guides</h3>
        <p className="mt-1 text-xs text-slate-400">
          Production-ready configs for <span className="font-medium text-indigo-300">{hosting}</span> deployment.
        </p>
      </div>
      <div className="space-y-3">
        {guides.map((g) => <GuideBlock key={g.filename} guide={g} />)}
      </div>
    </div>
  )
}

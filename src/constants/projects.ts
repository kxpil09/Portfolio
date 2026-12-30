import { Activity, BrainCircuit, HeartPulse, Radar } from "lucide-react";
import type { Project } from "@/types";

// Sorted by latest GitHub push (newest first). Private repos have no github link.
export const PROJECTS: Project[] = [
  {
    slug: "thetradecartel",
    name: "TheTradeCartel",
    icon: BrainCircuit,
    tagline: "Real-Time Market Analytics",
    summary:
      "A production market-analytics SaaS with 2,300+ users: 100+ FastAPI endpoints, 40 Next.js pages and live prices for 3,500+ NSE stocks. It only reads published snapshots and can never reach broker order execution.",
    period: "May 2026 — Present",
    featured: true,
    stack: ["Next.js", "Tailwind CSS", "FastAPI", "SQLite", "Redis", "ONNX", "XGBoost", "PayU", "GCP", "Cloudflare"],
    highlights: [
      "2,300+ registered users",
      "10,000 concurrent SSE clients, 0 errors",
      "Page reads p50 46 ms / p99 209 ms under load",
      "794 of 794 requests served mid-deploy",
    ],
    architecture: ["WebSocket Collectors", "Redis Tick Bus", "FastAPI", "SSE", "Next.js", "Cloudflare"],
    features: [
      "Binary WebSocket feeds for 3,500+ NSE stocks, streamed through Redis to browsers over SSE every 0.25s.",
      "Self-hosted FinBERT news sentiment on ONNX Runtime: 80.6% blended with rules, against 78.0% for rules alone, on 186 hand-labelled headlines.",
      "3-tier subscription system with 6 usage caps and SHA-512 verified PayU webhooks and an automatic payment reconciler.",
      "SEO layer: slug URLs with 308 redirects, JSON-LD, and a 620-URL sitemap (501 stock pages).",
      "1,400+ pytest tests gate every deploy in GitHub Actions.",
    ],
    challenges: [
      {
        problem: "A traffic surge exhausted memory and froze the server.",
        difficulty: "Every worker re-parsed 9 MB whole-market snapshots to serve one stock page.",
        solution: "Read the single symbol inside SQLite, streamed large files and capped memory per service.",
        tradeoff: "More queries against SQLite instead of one shared in-memory copy.",
        outcome: "Stock page went from 1.8s / 50 MB to 0.27s / 4 MB.",
      },
      {
        problem: "Rate limits were 4x weaker than intended once the API ran multiple workers.",
        difficulty: "Each Uvicorn worker kept its own in-memory counter.",
        solution: "Moved to shared per-IP counters in Redis across all workers.",
        tradeoff: "Adds a Redis dependency and a network hop per limited request.",
        outcome: "Limits hold at their configured values regardless of worker count.",
      },
      {
        problem: "The XGBoost backtest looked better than it should.",
        difficulty: "Same-night US close data leaked into the features (look-ahead).",
        solution: "Found the leak, re-ran the backtest leak-free, and labelled published results in-sample.",
        tradeoff: "Headline numbers dropped, in exchange for honesty.",
        outcome: "Published results are trustworthy and clearly labelled.",
      },
      {
        problem: "Deploys caused 60-90s of errors.",
        difficulty: "In-place builds served half-written assets.",
        solution: "Staged builds, then rolling reloads that replace one worker at a time.",
        tradeoff: "Needs disk space for two builds.",
        outcome: "794 of 794 requests answered during a live deploy.",
      },
    ],
    performance: [
      "10,000 concurrent SSE clients with 0 errors; page reads p50 46 ms, p99 209 ms.",
      "Heaviest page (/circuits) cut from 2,347 KB to 634 KB (73%).",
      "Cloudflare edge caching in front of the origin.",
    ],
    deployment: [
      "GCP VM (4 vCPU) behind a Cloudflare tunnel with no open inbound ports.",
      "Cloudflare edge caching.",
      "CI-gated rolling reloads for the API and the web app.",
    ],
    roadmap: [
      "Containerize for reproducible deploys.",
      "Metrics dashboard for latency and model drift.",
    ],
    links: {
      demo: "https://thetradecartel.in",
      demoLabel: "Website (members only)",
      video: "/videos/thetradecartel-demo.mp4",
      poster: "/images/projects/thetradecartel-demo.jpg",
    },
  },
  {
    slug: "healthmeal",
    name: "HealthMeal AI",
    icon: HeartPulse,
    tagline: "Health-Based Food Recommendations",
    summary:
      "Health-aware meal recommendations on Swiggy's MCP stack. A universal HealthScore is re-scored per user against their conditions, allergies, budget and weekly macros, with the deterministic rule behind every claim.",
    period: "Jul 2026",
    featured: true,
    stack: ["Next.js 15", "TypeScript", "MCP", "OAuth 2.1 (PKCE)", "Tailwind CSS", "Vitest", "Vercel"],
    highlights: [
      "Live Swiggy MCP, restaurants within 6 km",
      "128 unit + integration tests",
      "38 sequential API calls down to under 0.3s",
      "Deterministic rules engine, no model in scoring",
    ],
    architecture: ["Swiggy MCP", "OAuth 2.1 + PKCE", "Cache (5-min TTL)", "Rules Engine", "Solver", "Next.js UI"],
    features: [
      "Per-user re-scoring against health conditions, diet, allergies and budget.",
      "Allergies are hard excludes with synonym expansion (dairy covers paneer, ghee, butter).",
      "Weekly macro gaps reshape today's ranking.",
      "Every score is explained by the rules that actually fired.",
      "Per-user OAuth 2.1 with PKCE and AES-256-GCM encrypted token storage.",
    ],
    challenges: [
      {
        problem: "Each page interaction triggered 38 sequential Swiggy API calls.",
        difficulty: "Responses are LLM-facing prose, not JSON, and filter clicks refetched the whole city.",
        solution: "Per-user cache with a 5-minute TTL plus prose parsers.",
        tradeoff: "Menus can be up to 5 minutes stale.",
        outcome: "Interactions complete in under 0.3s.",
      },
      {
        problem: "Health claims must be traceable.",
        difficulty: "An LLM in the scoring path could hallucinate a claim.",
        solution: "Pure-function rules engine over published nutrition data; unknown stays unknown.",
        tradeoff: "Less flexible than a model for free-text dish understanding.",
        outcome: "Every claim maps to a rule; 128 tests lock the behaviour.",
      },
    ],
    performance: ["5-minute per-user cache replaced 38 sequential calls per interaction."],
    deployment: [
      "Hosted on Vercel with a sample menu; live Swiggy data runs on localhost because of OAuth redirect allow-listing.",
    ],
    roadmap: [
      "LLM layer for natural-language intent, kept out of the scoring path.",
      "Extend health context to Instamart and Dineout.",
    ],
    links: {
      github: "https://github.com/kxpil09/HealthMeal-AI",
      demo: "https://healthmeal.vercel.app",
    },
  },
  {
    slug: "sla-monitor",
    name: "SLA Monitor",
    icon: Radar,
    tagline: "Uptime Monitoring",
    summary:
      "An uptime and latency monitor: Celery Beat checks every registered service every 2 minutes, stores the history in PostgreSQL and emails only when a service's state changes.",
    period: "Feb 2026 — May 2026",
    featured: true,
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker", "React"],
    highlights: [
      "6-container Docker Compose stack",
      "Checks every service each 2 minutes",
      "Alerts on down, recovery and every 5th repeat failure",
      "Alembic migrations and pytest suite",
    ],
    architecture: ["Celery Beat", "Redis", "Celery Worker", "PostgreSQL", "FastAPI", "React"],
    features: [
      "One Celery task per service, with a 5-second timeout, so a slow site never holds up the others.",
      "Error responses (4xx and 5xx), timeouts and failed connections all count as down.",
      "Latency and status history for every check.",
      "Alert recipients can be changed from the API without a redeploy.",
    ],
    challenges: [
      {
        problem: "Emailing on every failed check floods the inbox during an outage.",
        difficulty: "Checks run every 2 minutes, so one long outage means dozens of failures.",
        solution: "A per-service alert state in PostgreSQL that emails on state changes only.",
        tradeoff: "A reminder arrives only on every 5th repeat failure.",
        outcome: "One email when a service goes down and one when it recovers, plus spaced reminders.",
      },
    ],
    performance: ["Checks run in a background worker, so they never block the API."],
    deployment: ["Docker Compose: API, worker, beat, PostgreSQL, Redis and frontend."],
    roadmap: ["Expected status code per service.", "Public status page."],
    links: { github: "https://github.com/kxpil09/SLA-Monitoring" },
  },
  {
    slug: "systemlens",
    name: "SystemLens",
    icon: Activity,
    tagline: "Real-Time System Performance Monitoring",
    summary:
      "A lightweight Python agent that collects CPU, memory, disk and network metrics and ships them in batches to a pluggable storage backend (SQL Server, Postgres, SQLite, TimescaleDB) for Grafana dashboards.",
    period: "Jun 2026",
    featured: true,
    stack: ["Python", "psutil", "TimescaleDB", "SQL Server", "Grafana", "Docker", "pytest"],
    highlights: [
      "Pluggable MetricsStore backends",
      "Batched writes with retry + graceful shutdown",
      "Grafana + TimescaleDB via Docker Compose",
      "Env-driven config, mocked-psutil tests",
    ],
    architecture: ["sysmon agent (psutil)", "Buffer + Batch", "MetricsStore", "TimescaleDB / SQL Server", "Grafana"],
    features: [
      "Collect, buffer, batched-write loop with retries and graceful shutdown.",
      "Abstract MetricsStore: adding a backend is a new subclass, no agent changes.",
      "Everything configured via environment variables.",
      "Evolved from a Power BI v1 to Grafana for real-time operational views.",
    ],
    challenges: [
      {
        problem: "Power BI could not serve real-time operational metrics or alerting.",
        difficulty: "It is a business-reporting tool built around refreshes, not streams.",
        solution: "Moved to TimescaleDB + Grafana, brought up with Docker Compose.",
        tradeoff: "More moving parts than a single BI file.",
        outcome: "Live dashboards on a production-style stack.",
      },
    ],
    performance: ["Batched inserts reduce per-write overhead."],
    deployment: ["Dockerfile for the agent; Compose stack for TimescaleDB + Grafana."],
    roadmap: ["Prometheus and InfluxDB backends.", "Alerting rules."],
    links: {
      github: "https://github.com/kxpil09/System-Information-and-Performance-Monitor",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

import { Activity, BrainCircuit, HeartPulse } from "lucide-react";
import { SOCIALS } from "@/constants/site";
import type { Project } from "@/types";

// Sorted by latest GitHub push (newest first). Private repos have no github link.
export const PROJECTS: Project[] = [
  {
    slug: "thetradecartel",
    name: "TheTradeCartel",
    icon: BrainCircuit,
    tagline: "Algorithmic Trading Platform",
    summary:
      "A full-stack algorithmic trading platform with a REST API and 34 server-rendered pages. Public visitors see published market snapshots and can never reach broker order execution.",
    period: "Aug 2026",
    featured: true,
    stack: ["Next.js", "Tailwind CSS", "FastAPI", "SQLite", "Redis", "XGBoost", "PayU", "GCP", "Cloudflare"],
    highlights: [
      "2,000 NSE symbols via 3 collector lanes",
      "4 Uvicorn workers on a 2-vCPU GCP VM",
      "620-URL sitemap, heaviest page cut 73%",
      "3-tier subscriptions, sha512-verified PayU",
    ],
    architecture: ["Collectors (300s/60s/15s)", "Redis Tick Bus", "FastAPI", "SSE", "Next.js", "Cloudflare"],
    features: [
      "Three collector lanes (300s, 60s, 15s) over 2,000 NSE symbols with live prices over SSE.",
      "API scaled to 4 Uvicorn workers with a Redis tick bus and shared per-IP rate-limit counters.",
      "3-tier subscription system with 6 usage caps and sha512-verified PayU checkout, covered by 40 pricing tests.",
      "SEO layer: slug URLs with 308 redirects, JSON-LD, and a 620-URL sitemap (501 stock pages).",
      "Weekly-retrained XGBoost gap model behind the BTST signal.",
    ],
    challenges: [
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
        solution: "Staged builds and swapped them in atomically.",
        tradeoff: "Needs disk space for two builds.",
        outcome: "Per-deploy errors dropped to ~1-2s.",
      },
    ],
    performance: [
      "Heaviest page (/circuits) cut from 2,347 KB to 634 KB (73%).",
      "Cloudflare edge caching in front of the origin.",
    ],
    deployment: [
      "GCP VM (2 vCPU) with 4 Uvicorn workers.",
      "Cloudflare edge caching.",
      "Atomic staged build swaps.",
    ],
    roadmap: [
      "Containerize for reproducible deploys.",
      "Metrics dashboard for latency and model drift.",
    ],
    links: { demo: "https://thetradecartel.in", telegram: SOCIALS.telegram },
  },
  {
    slug: "healthmeal",
    name: "HealthMeal AI",
    icon: HeartPulse,
    tagline: "Health-Based Food Recommendations",
    summary:
      "Health-aware meal recommendations on Swiggy's MCP stack. A universal HealthScore is re-scored per user against their conditions, allergies, budget and weekly macros, with the deterministic rule behind every claim.",
    period: "May 2026",
    featured: true,
    stack: ["Next.js 15", "TypeScript", "MCP", "OAuth 2.1 (PKCE)", "Tailwind CSS", "Vitest", "Vercel"],
    highlights: [
      "Live Swiggy MCP, restaurants within 6 km",
      "127 unit + integration tests",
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
        outcome: "Every claim maps to a rule; 127 tests lock the behaviour.",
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

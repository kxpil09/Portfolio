import type { ExperienceItem } from "@/types";

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Infor",
    role: "Associate Software Engineer",
    location: "Hyderabad, India",
    period: "Oct 2024 — Present",
    summary:
      "Infinium Self Service for HCM (SHCM) — enterprise payroll and HCM platform.",
    bullets: [
      "Built an agentic AI pipeline connecting the HCM codebase to an IBM i MCP server, giving LLM agents two-way read/write access to live business data within approval rules.",
      "Migrated the product from Java 8 to 17, WebSphere to Open Liberty and Ant to Maven; built GitLab CI/CD from scratch, deploying to production Windows Servers.",
      "Tuned REST and GraphQL APIs backed by IBM i and PostgreSQL, cutting data retrieval time by ~25% for 150+ clients.",
      "Integrated product data with Infor's Knowledge Hub and 2 internal AI agents for cross-product data and setup.",
      "Implemented transaction-scoped deep links for approval emails with encrypted request tokens and SHA hashing across 5+ workflow modules.",
      "Resolved 250+ OWASP vulnerabilities flagged by HCL AppScan; generated SBOMs and wrote Python scripts to validate APIs in CI/CD.",
      "Primary code reviewer for the team; ran 200+ functional and regression tests in GitLab workflows.",
    ],
  },
  {
    company: "BuzzClan",
    role: "Associate IT Trainee",
    location: "Mohali, India",
    period: "Mar 2024 — Jul 2024",
    summary: "Internal HR and optimization AI tools (proof of concept).",
    bullets: [
      "Built 12+ FastAPI REST endpoints for a proof of concept and tuned PostgreSQL queries to lower latency by 20%.",
      "Automated document field extraction with a Python pipeline calling an LLM API, cutting manual data entry by ~40%.",
    ],
  },
];

export const EDUCATION = {
  school: "Chandigarh University",
  degree: "B.E. Computer Science and Engineering",
  period: "Aug 2020 — May 2024",
  location: "Mohali, Punjab",
  cgpa: "8.2",
};

export const CERTIFICATIONS = [
  {
    name: "GitLab CI/CD: Pipelines, CI/CD and DevOps for Beginners",
    issuer: "Udemy",
    url: "",
  },
  {
    name: "The AI Engineer Course: Complete AI Engineer Bootcamp",
    issuer: "Udemy",
    url: "",
  },
];

export const ACHIEVEMENTS = [
  { name: "Spot Award — Infor, Hyderabad", date: "Q4 2025, Q3 2026" },
  { name: "3rd Prize — SPECATHON National Hackathon", date: "Sep 2023" },
];

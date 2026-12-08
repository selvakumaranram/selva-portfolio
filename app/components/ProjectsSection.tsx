"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

type Project = {
  name: string;
  summary: string;
  status: "Delivered" | "In Progress";
  color: string;
  challenge: string;
  solution: string;
  impact: string[];
  tech: string[];
  link?: string;
};

const projects: Project[] = [
  {
    name: "Workflow-Mailer",
    summary: "Event-driven email automation with retry handling on Azure Event Grid.",
    status: "Delivered",
    color: "indigo",
    challenge:
      "Email triggering and event processing were manual and error-prone, slowing down downstream workflows.",
    solution:
      "Exposed a secure webhook and built an Azure Event Grid-based asynchronous workflow with event persistence and retry handling.",
    impact: [
      "~70% reduction in manual effort",
      "Improved overall workflow efficiency",
      "Reliable retry handling for failed events",
    ],
    tech: ["Azure Event Grid", "Spring Boot", "Webhooks"],
  },
  {
    name: "API-AUTH 2.0",
    summary: "Centralized authentication and authorization across services.",
    status: "Delivered",
    color: "violet",
    challenge:
      "Services had no centralized way to authenticate and authorize requests, leading to inconsistent access control.",
    solution:
      "Built centralized auth using Spring Security and Azure AD / Entra ID with token validation and role-based access control.",
    impact: [
      "Unified secure auth layer across services",
      "Consistent role-based access control",
      "Centralized token validation",
    ],
    tech: ["Spring Security", "Azure AD / Entra ID", "JWT"],
  },
  {
    name: "User Profile Management Service",
    summary: "Java 17 microservices for profile and household management.",
    status: "Delivered",
    color: "cyan",
    challenge:
      "Profile and household management needed a scalable redesign with better performance and stronger validation.",
    solution:
      "Designed Java 17-based Spring Boot microservices, optimizing system design and implementing efficient database indexing.",
    impact: ["~50% faster performance", "Robust validation", "Role-based access controls"],
    tech: ["Java 17", "Spring Boot", "Database Indexing"],
  },
  {
    name: "Generic PDF Utility",
    summary: "Reusable PDF field mapping and template population framework.",
    status: "Delivered",
    color: "emerald",
    challenge:
      "Every team was building one-off PDF generation logic, duplicating effort across projects.",
    solution:
      "Designed a reusable PDF field mapping and dynamic template population framework integrated with Azure Blob Storage.",
    impact: [
      "Reusable across teams",
      "Cut development time for new PDF workflows",
      "Centralized template management",
    ],
    tech: ["Java", "Azure Blob Storage"],
  },
  {
    name: "React Dynamic Workflow Form",
    summary: "JSON-driven dynamic forms rendered from backend configuration.",
    status: "In Progress",
    color: "amber",
    challenge:
      "Static forms couldn't keep pace with frequently changing business rules and approval logic.",
    solution:
      "Developed JSON-driven dynamic forms in React where UI fields render from backend config, integrated with Camunda Workflow APIs, with conditional logic and approval/rejection flows.",
    impact: [
      "Configurable forms without redeploys",
      "Secure REST API integration",
      "Built-in approval/rejection workflow",
    ],
    tech: ["React.js", "Camunda", "REST API"],
  },
  {
    name: "AI Pulse",
    summary: "Automated AI news aggregator that fetches, dedupes, and ranks stories with an LLM pipeline.",
    status: "In Progress",
    color: "pink",
    challenge:
      "AI news moves too fast to track by hand — relevant stories are scattered across RSS feeds, Hacker News, GitHub trending, and arXiv, with no single ranked view of what actually matters.",
    solution:
      "Built a Python pipeline (RSS, Hacker News, GitHub Trending) that dedupes stories, summarizes each in original wording with an LLM, and scores importance — publishing to a Next.js/Postgres site with a ranked \"Essential\" view and a chronological \"Latest\" feed, refreshed every 6 hours via GitHub Actions cron.",
    impact: [
      "Zero-cost infrastructure — Supabase Postgres and Vercel free tiers, pennies/day in LLM calls",
      "Every summary links back to its source — no republishing, SEO-safe by design",
      "Phase 4 distribution agents (LinkedIn/Instagram/YouTube drafts) planned with human review before posting",
    ],
    tech: ["Python", "Claude API", "Next.js", "Supabase Postgres", "GitHub Actions"],
    link: "https://github.com/selvakumaranram/AI-blog",
  },
  {
    name: "QuantDesk",
    summary: "Research-first trading system that ranks watchlists by momentum, sentiment, and risk-aware sizing.",
    status: "In Progress",
    color: "sky",
    challenge:
      "Most retail trading strategies chase signals without research discipline, sizing risk poorly and rarely beating a simple buy-and-hold baseline.",
    solution:
      "Built a Python research engine for Indian equities, US stocks, and crypto that ranks watchlists by combining price momentum, news sentiment scoring, and capital-aware position sizing — capped at 60% capital deployed and 20% per position, long ideas only.",
    impact: [
      "Phase 1 research & recommendation engine complete, with console and HTML dashboard outputs",
      "Risk guardrails (capital and position caps) built in from day one rather than bolted on later",
      "Phase 2 roadmap (backtesting, paper trading, execution via Kite Connect) scoped before any live capital is deployed",
    ],
    tech: ["Python", "yfinance", "Kite Connect", "VADER", "VectorBT"],
    link: "https://github.com/selvakumaranram/ai-trader",
  },
];

const colorMap: Record<
  string,
  { dot: string; text: string; border: string; bg: string }
> = {
  indigo: { dot: "bg-indigo-500", text: "text-indigo-400", border: "border-indigo-500/40", bg: "bg-indigo-500/5" },
  violet: { dot: "bg-violet-500", text: "text-violet-400", border: "border-violet-500/40", bg: "bg-violet-500/5" },
  cyan: { dot: "bg-cyan-500", text: "text-cyan-400", border: "border-cyan-500/40", bg: "bg-cyan-500/5" },
  emerald: { dot: "bg-emerald-500", text: "text-emerald-400", border: "border-emerald-500/40", bg: "bg-emerald-500/5" },
  amber: { dot: "bg-amber-500", text: "text-amber-400", border: "border-amber-500/40", bg: "bg-amber-500/5" },
  pink: { dot: "bg-pink-500", text: "text-pink-400", border: "border-pink-500/40", bg: "bg-pink-500/5" },
  sky: { dot: "bg-sky-500", text: "text-sky-400", border: "border-sky-500/40", bg: "bg-sky-500/5" },
};

export default function ProjectsSection() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedProject = projects.find((p) => p.name === selected);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Selected work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {projects.map((p) => {
            const colors = colorMap[p.color];
            const isSelected = selected === p.name;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30, rotateX: 20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ transformPerspective: 1000 }}
              >
              <TiltCard max={8} className="rounded-xl">
              <button
                onClick={() => setSelected(isSelected ? null : p.name)}
                className={`w-full h-full text-left rounded-xl p-6 border transition-colors ${
                  isSelected
                    ? `${colors.border} ${colors.bg}`
                    : "border-gray-800/60 bg-gray-900/60 hover:border-gray-700"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${
                      p.status === "Delivered"
                        ? "text-emerald-400 border-emerald-500/30"
                        : "text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-1.5">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.summary}</p>
              </button>
              </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`rounded-xl border p-8 bg-gray-900/60 ${colorMap[selectedProject.color].border}`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">{selectedProject.name}</h3>
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm ${colorMap[selectedProject.color].text} hover:underline`}
                >
                  View on GitHub ↗
                </a>
              )}
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mb-6">
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-widest mb-2 ${
                    colorMap[selectedProject.color].text
                  }`}
                >
                  Challenge
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">{selectedProject.challenge}</p>
              </div>
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-widest mb-2 ${
                    colorMap[selectedProject.color].text
                  }`}
                >
                  Solution
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">{selectedProject.solution}</p>
              </div>
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-widest mb-2 ${
                    colorMap[selectedProject.color].text
                  }`}
                >
                  Impact
                </p>
                <ul className="space-y-1.5">
                  {selectedProject.impact.map((imp) => (
                    <li key={imp} className="text-sm text-gray-400 flex gap-2">
                      <span
                        className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${
                          colorMap[selectedProject.color].dot
                        }`}
                      />
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs rounded-full bg-gray-800/70 border border-gray-700/50 text-gray-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

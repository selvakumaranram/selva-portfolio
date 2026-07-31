"use client";

import { motion } from "framer-motion";

const areas = [
  {
    title: "Microservices",
    color: "indigo",
    summary:
      "Designing independently deployable Spring Boot services with clear contracts and clean domain boundaries.",
    points: [
      "Service interface & API contract design",
      "Database schema design per service",
      "Spring WebFlux for high-throughput APIs",
      "Low-Level Design (LLD) facilitation",
    ],
  },
  {
    title: "Event-Driven Architecture",
    color: "violet",
    summary:
      "Building asynchronous, decoupled systems with Kafka and Azure Event Grid for real-time processing.",
    points: [
      "Apache Kafka producers & consumers",
      "Azure Event Grid topics & subscriptions",
      "Event persistence & retry handling",
      "Decoupled, scalable service communication",
    ],
  },
  {
    title: "Cloud-Native (Azure)",
    color: "cyan",
    summary: "Shipping infrastructure and applications on Azure with automated, repeatable provisioning.",
    points: [
      "Container Apps & App Jobs",
      "Blob Storage & Cosmos DB",
      "Azure AD / Entra ID integration",
      "Reusable ARM templates",
    ],
  },
  {
    title: "Backend / API Engineering",
    color: "emerald",
    summary: "Building fast, reliable REST APIs and hardening them against real production failure modes.",
    points: [
      "RESTful API design",
      "Redis caching for hot paths",
      "Retry & Circuit Breaker resilience patterns",
      "Query & index optimization",
    ],
  },
  {
    title: "Full-Stack Development",
    color: "amber",
    summary: "Delivering complete features end-to-end, from Spring Boot services to React interfaces.",
    points: [
      "React.js component architecture",
      "JSON-driven dynamic forms",
      "State management & performance tuning",
      "CI/CD with GitHub Actions, Docker & Kubernetes",
    ],
  },
  {
    title: "AI & Agentic Development",
    color: "pink",
    summary: "Using AI-assisted tooling deliberately to accelerate delivery without cutting corners on quality.",
    points: [
      "Prompt engineering for dev workflows",
      "Cursor IDE & GitHub Copilot",
      "Claude AI & ChatGPT-assisted design",
      "AI-accelerated unit testing",
    ],
  },
];

const colorMap: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  indigo: { text: "text-indigo-400", bg: "bg-indigo-500/10", border: "hover:border-indigo-500/30", dot: "bg-indigo-400" },
  violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "hover:border-violet-500/30", dot: "bg-violet-400" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "hover:border-cyan-500/30", dot: "bg-cyan-400" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "hover:border-emerald-500/30", dot: "bg-emerald-400" },
  amber: { text: "text-amber-400", bg: "bg-amber-500/10", border: "hover:border-amber-500/30", dot: "bg-amber-400" },
  pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "hover:border-pink-500/30", dot: "bg-pink-400" },
};

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-24 bg-gray-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Core strengths
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Areas of <span className="text-gradient">Expertise</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, i) => {
            const colors = colorMap[area.color];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
                className={`bg-gray-900/60 border border-gray-800/60 rounded-xl p-6 transition-colors ${colors.border}`}
              >
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center mb-4`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
                </div>
                <h3 className="text-white font-semibold mb-2">{area.title}</h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">{area.summary}</p>
                <ul className="space-y-1.5">
                  {area.points.map((point) => (
                    <li key={point} className="text-xs text-gray-500 flex gap-2">
                      <span className={`mt-1 w-1 h-1 rounded-full shrink-0 ${colors.dot}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

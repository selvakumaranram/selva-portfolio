"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Job = {
  company: string;
  role: string;
  period: string;
  color: string;
  current?: boolean;
  responsibilities: string[];
  tech: string[];
};

const jobs: Job[] = [
  {
    company: "EPAM Systems",
    role: "Senior Software Developer",
    period: "May 2026 - Present",
    color: "rose",
    current: true,
    responsibilities: [
      "Onboarded onto a wealth management platform for a global financial services client, working across backend batch and frontend systems",
      "Completed onboarding training on agentic AI and generative AI workflows",
      "Developing and maintaining Java batch applications on an in-house proprietary batch processing framework",
      "Contributing to a Thymeleaf-based frontend JavaScript application",
      "Building and maintaining CI/CD pipelines with Jenkins, deploying via Helm charts",
    ],
    tech: ["Java", "Batch Processing", "Thymeleaf", "JavaScript", "Jenkins", "Helm", "Agentic AI"],
  },
  {
    company: "Incedo Inc.",
    role: "Senior Software Developer",
    period: "Jan 2025 - May 2026",
    color: "indigo",
    responsibilities: [
      "Workflow-Mailer — secure webhook + Azure Event Grid async workflow with event persistence and retry handling, cutting manual effort ~70%",
      "API-AUTH 2.0 — centralized authentication and authorization using Spring Security and Azure AD / Entra ID with RBAC",
      "User Profile Management Service — Java 17 Spring Boot microservices with optimized DB indexing, ~50% faster performance",
      "Generic PDF Utility — reusable PDF field mapping and dynamic template population framework integrated with Azure Blob Storage",
      "React Dynamic Workflow Form — JSON-driven dynamic forms integrated with Camunda Workflow APIs, with conditional logic and approvals",
      "Built reusable Azure ARM templates for consistent infrastructure provisioning across environments",
      "Participated in Low-Level Design discussions defining service interfaces, API contracts, and database schemas",
      "Used AI-assisted tools (Cursor IDE, Claude AI, ChatGPT, GitHub Copilot) with prompt engineering to accelerate development",
    ],
    tech: ["Java 17", "Spring Boot", "Spring Security", "Azure Event Grid", "Azure AD", "Cosmos DB", "React"],
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Java Full Stack Developer",
    period: "Nov 2020 - Jan 2025",
    color: "violet",
    responsibilities: [
      "Designed scalable Spring Boot microservices for carrier integration, order synchronization, and shipment tracking",
      "Built RESTful APIs with Spring WebFlux for high performance, low-latency service communication",
      "Implemented event-driven architecture with Apache Kafka, plus Retry/Circuit Breaker patterns for reliability under failure",
      "Cut database and API response times ~30% through query/indexing optimization, and a further 40% on hot paths with Redis caching",
      "Built React.js UI components and led frontend performance optimization",
      "Cut production defects ~60% by introducing JUnit and Mockito unit testing frameworks",
      "Built CI/CD pipelines with GitHub Actions, deploying containerized apps via Docker and Kubernetes",
      "Mentored junior developers and led knowledge-sharing sessions",
    ],
    tech: ["Java", "Spring Boot", "Spring WebFlux", "Kafka", "Redis", "React.js", "Docker", "Kubernetes"],
  },
  {
    company: "OASYS Cybernetics Pvt. Ltd",
    role: "JavaScript / Node API Developer",
    period: "Dec 2019 - Feb 2020",
    color: "cyan",
    responsibilities: [
      "Engineered scalable REST APIs for the Tamil Nadu Government HMIS platform",
      "Delivered Biomedical Waste Management, Operation Theater, and Notification Manager modules",
    ],
    tech: ["Node.js", "JavaScript", "REST API"],
  },
];

const colorMap: Record<string, { dot: string; text: string; border: string }> = {
  rose: { dot: "bg-rose-500", text: "text-rose-400", border: "border-rose-500/30" },
  indigo: { dot: "bg-indigo-500", text: "text-indigo-400", border: "border-indigo-500/30" },
  violet: { dot: "bg-violet-500", text: "text-violet-400", border: "border-violet-500/30" },
  cyan: { dot: "bg-cyan-500", text: "text-cyan-400", border: "border-cyan-500/30" },
};

export default function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="py-24 bg-gray-900/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Where I&apos;ve worked
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Work <span className="text-gradient">Experience</span>
          </h2>
        </div>

        <div className="relative pl-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gray-800" />
          {jobs.map((job, i) => {
            const colors = colorMap[job.color];
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative mb-6"
              >
                <span
                  className={`absolute -left-8 top-6 w-3.5 h-3.5 rounded-full ${colors.dot} ring-4 ring-gray-950`}
                />
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className={`w-full text-left bg-gray-900/60 border rounded-xl p-6 transition-colors ${
                    isOpen ? colors.border : "border-gray-800/60 hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                      <p className={`text-sm ${colors.text}`}>{job.company}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {job.current && (
                        <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Current
                        </span>
                      )}
                      <span className="text-xs text-gray-500 whitespace-nowrap">{job.period}</span>
                    </div>
                  </div>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gray-800/60"
                    >
                      <ul className="space-y-2 mb-4">
                        {job.responsibilities.map((r) => (
                          <li key={r} className="text-sm text-gray-400 flex gap-2">
                            <span className={`mt-1.5 w-1 h-1 rounded-full ${colors.dot} shrink-0`} />
                            {r}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {job.tech.map((t) => (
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
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

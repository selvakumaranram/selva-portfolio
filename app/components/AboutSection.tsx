"use client";

import { motion } from "framer-motion";

const strengths = [
  {
    title: "Microservices & Event-Driven Design",
    description:
      "Designing scalable Spring Boot microservices and Kafka/Azure Event Grid pipelines that decouple systems and process data in real time.",
  },
  {
    title: "Cloud-Native on Azure",
    description:
      "Building on Container Apps, App Jobs, Blob Storage, Cosmos DB, and Event Grid, with reusable ARM templates for consistent provisioning.",
  },
  {
    title: "Performance Optimization",
    description:
      "Cutting response times through Redis caching, query/index tuning, and resilience patterns like retry and circuit breaker.",
  },
  {
    title: "AI-Assisted Engineering",
    description:
      "Using Cursor IDE, Claude AI, ChatGPT, and GitHub Copilot with deliberate prompt engineering to ship faster without sacrificing quality.",
  },
];

const timeline = [
  { year: "2019", event: "Started career as a JavaScript/Node API Developer at OASYS Cybernetics" },
  { year: "2020", event: "Joined Tata Consultancy Services as a Java Full Stack Developer" },
  { year: "2025", event: "Joined Incedo Inc. as a Senior Software Developer" },
  { year: "2026", event: "Joined EPAM Systems as a Senior Software Developer" },
  { year: "Now", event: "Building batch and frontend systems on a wealth management platform, with agentic AI in the workflow" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gray-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-gray-400 leading-relaxed"
          >
            <p>
              I started out writing <span className="text-cyan-300">Node.js REST APIs</span> for
              a government healthcare platform, then spent over four years at{" "}
              <span className="text-violet-300">Tata Consultancy Services</span> building{" "}
              <span className="text-indigo-300">Spring Boot microservices</span> for logistics
              and shipment tracking — carrier integration, order sync, Kafka event streams, and
              the Redis caching layer that cut API latency by 40%.
            </p>
            <p>
              I followed that with a stint at{" "}
              <span className="text-indigo-300">Incedo Inc.</span>, building event-driven
              workflow systems on Azure, centralized authentication with Spring Security and
              Entra ID, and JSON-driven dynamic forms in React. Today, as a{" "}
              <span className="text-rose-300">Senior Software Developer at EPAM Systems</span>, I
              work on a wealth management platform — Java batch applications on an in-house
              framework and a Thymeleaf-based frontend, shipped through Jenkins and Helm — while
              applying agentic AI practices picked up during onboarding.
            </p>
            <p>
              I care about systems that stay fast and reliable under real load, and about writing
              code other engineers can pick up without a debrief.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href="https://www.linkedin.com/in/selvakumaran-ramachandran-b9a585b2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-indigo-400 transition-colors text-sm"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/selvakumaranram"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-indigo-400 transition-colors text-sm"
              >
                GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="grid grid-cols-2 gap-4 mb-8">
              {strengths.map((s) => (
                <div
                  key={s.title}
                  className="bg-gray-900/60 border border-gray-800/60 rounded-xl p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-3">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>

            <div>
              {timeline.map((t) => (
                <div
                  key={t.year}
                  className="flex gap-4 py-3 border-b border-gray-800/50 last:border-b-0"
                >
                  <span className="text-indigo-400 font-mono text-sm w-14 shrink-0">
                    {t.year}
                  </span>
                  <span className="text-gray-400 text-sm">{t.event}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

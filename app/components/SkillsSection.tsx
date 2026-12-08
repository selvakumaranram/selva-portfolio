"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Skill = { name: string; level: number };
type Category = { key: string; label: string; color: string; skills: Skill[] };

const categories: Category[] = [
  {
    key: "backend",
    label: "Backend",
    color: "indigo",
    skills: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 90 },
      { name: "Spring Security", level: 80 },
      { name: "Spring WebFlux", level: 75 },
      { name: "REST API Design", level: 90 },
      { name: "Microservices", level: 85 },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    color: "violet",
    skills: [
      { name: "React", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "Node.js", level: 75 },
    ],
  },
  {
    key: "cloud",
    label: "Cloud & DevOps",
    color: "cyan",
    skills: [
      { name: "Azure (Event Grid, Cosmos DB, Blob Storage)", level: 80 },
      { name: "Docker", level: 80 },
      { name: "Kubernetes", level: 70 },
      { name: "GitHub Actions", level: 80 },
      { name: "Jenkins", level: 75 },
      { name: "Helm", level: 70 },
      { name: "Apache Kafka", level: 80 },
    ],
  },
  {
    key: "databases",
    label: "Databases",
    color: "emerald",
    skills: [
      { name: "Cosmos DB", level: 70 },
      { name: "Redis", level: 75 },
      { name: "Query & Index Optimization", level: 80 },
    ],
  },
  {
    key: "ai",
    label: "AI & GenAI",
    color: "pink",
    skills: [
      { name: "Prompt Engineering", level: 85 },
      { name: "Agentic AI Development", level: 75 },
      { name: "Cursor IDE", level: 85 },
      { name: "Claude AI", level: 85 },
      { name: "GitHub Copilot", level: 80 },
    ],
  },
];

const colorMap: Record<
  string,
  { text: string; bg: string; border: string; bar: string }
> = {
  indigo: { text: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/40", bar: "bg-indigo-500" },
  violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/40", bar: "bg-violet-500" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/40", bar: "bg-cyan-500" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/40", bar: "bg-emerald-500" },
  pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/40", bar: "bg-pink-500" },
};

const allSkills = Array.from(new Set(categories.flatMap((c) => c.skills.map((s) => s.name))));

export default function SkillsSection() {
  const [active, setActive] = useState(categories[0].key);
  const activeCategory = categories.find((c) => c.key === active)!;
  const colors = colorMap[activeCategory.color];

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            What I work with
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => {
            const cColors = colorMap[c.color];
            const isActive = active === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  isActive
                    ? `${cColors.bg} ${cColors.text} ${cColors.border}`
                    : "border-gray-800 text-gray-400 hover:text-gray-200"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 gap-x-10 gap-y-6 max-w-4xl mx-auto mb-16"
        >
          {activeCategory.skills.map((skill, i) => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{skill.name}</span>
                <span className={colors.text}>{skill.level}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                  className={`h-full rounded-full ${colors.bar}`}
                />
              </div>
            </div>
          ))}
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 text-xs rounded-full bg-gray-800/70 border border-gray-700/50 text-gray-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

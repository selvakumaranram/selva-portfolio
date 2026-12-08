"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import HeroAvatar from "./HeroAvatar";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

const techBadges = [
  "Java",
  "Spring Boot",
  "React",
  "Microservices",
  "Azure",
  "Kafka",
  "Docker",
  "Kubernetes",
];

const stats = [
  { value: "6+", label: "Years Experience" },
  { value: "5+", label: "Years Java" },
  { value: "70%", label: "Efficiency Gains" },
  { value: "4", label: "Companies" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-cyan-600/20 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 0.75, scale: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <HeroScene />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,7,18,0.55)_0%,rgba(3,7,18,0.2)_45%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-32 grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-8 items-center"
      >
        <div className="text-center lg:text-left order-2 lg:order-1">
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 bg-gray-900/60 border border-gray-800/60 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-sm text-gray-300">
            Open to New Opportunities
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
        >
          Selvakumaran
          <br />
          <span className="text-gradient">Ramachandran</span>
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-lg sm:text-xl text-gray-400">
          Senior Full Stack Engineer
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap justify-center lg:justify-start gap-2 max-w-2xl mx-auto lg:mx-0"
        >
          {techBadges.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-sm rounded-full bg-gray-800/70 border border-gray-700/50 text-gray-300"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
          <a
            href="#contact"
            className="px-6 py-3 rounded-full text-white font-medium"
            style={{ background: "linear-gradient(to right, #4f46e5, #7c3aed)" }}
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="px-6 py-3 rounded-full border border-gray-700 text-gray-200 font-medium hover:border-gray-500 transition-colors"
          >
            View My Work
          </a>
          <a
            href="/SK_JAVA_DEVELOPER.pdf"
            download
            className="px-6 py-3 rounded-full border border-indigo-500/50 text-indigo-300 font-medium hover:bg-indigo-500/10 transition-colors"
          >
            ⬇ Download Resume
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto lg:mx-0"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-bold text-gradient">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <HeroAvatar />
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}

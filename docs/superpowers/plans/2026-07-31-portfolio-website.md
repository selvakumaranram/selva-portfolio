# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the full Next.js portfolio website described in `PORTFOLIO_RECREATION_GUIDE.md` and `docs/superpowers/specs/2026-07-31-portfolio-website-design.md`, populated with real content from `SK_JAVA_DEVELOPER.pdf`.

**Architecture:** Next.js 15 App Router site with a single page (`app/page.tsx`) composing 8 section components (`Navbar`, `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `ExpertiseSection`, `ContactSection`) under `app/components/`. Each component is self-contained, reads only static local data arrays (no external data fetching), and is styled with Tailwind utility classes plus the custom utilities defined in `app/globals.css`. Client-interactive components (`Navbar`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`) are marked `"use client"`.

**Tech Stack:** Next.js 15.1.6, React 19, TypeScript 5, Tailwind CSS 3.4.1, Framer Motion 12.0.6, Inter font via `next/font/google`.

## Global Constraints

- Dark-only theme, body background locked to `#030712` (no light mode toggle).
- Tailwind CSS **v3** syntax (`@tailwind base/components/utilities`, `tailwind.config.ts`) — do not let tooling default to Tailwind v4.
- No images, no external image dependencies — CSS/SVG only.
- No contact form — links only.
- Every Tailwind class must appear as a literal string in source (no `string.replace()` or template-literal class construction), so the Tailwind content scanner picks it up and production builds don't purge needed styles.
- All content (name, companies, dates, metrics, links) must match the real resume data and URLs already collected — no placeholder content.
- Real links: LinkedIn `https://linkedin.com/in/selvakumaran-ramachandran`, GitHub `https://github.com/selvakumaranram`, Scaler `https://scaler.com/academy/profile`, Email `skumaran449@gmail.com`.

---

### Task 1: Project scaffold — config, globals.css, resume asset

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `tailwind.config.ts`
- Create: `next-env.d.ts`
- Create: `.gitignore`
- Create: `app/globals.css`
- Create: `public/SK_JAVA_DEVELOPER.pdf` (copy of existing `SK_JAVA_DEVELOPER.pdf`)

**Interfaces:**
- Produces: Tailwind utility classes `.text-gradient`, `.text-gradient-secondary`, `.bg-glass`, `.border-glow` (used by every later component task).
- Produces: a working `npm install` / `npm run dev` / `npm run build` toolchain that later tasks assume exists.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "sk-portfolio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "next": "15.1.6",
    "framer-motion": "^12.0.6"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "autoprefixer": "^10",
    "eslint": "^9",
    "eslint-config-next": "15.1.6",
    "@eslint/eslintrc": "^3"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.ts`**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

- [ ] **Step 4: Create `postcss.config.mjs`**

```javascript
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

- [ ] **Step 5: Create `eslint.config.mjs`**

```javascript
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
```

- [ ] **Step 6: Create `tailwind.config.ts`**

```typescript
import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
} satisfies Config;
```

- [ ] **Step 7: Create `next-env.d.ts`**

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

- [ ] **Step 8: Create `.gitignore`**

```
# dependencies
/node_modules

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# typescript
*.tsbuildinfo
next-env.d.ts
```

- [ ] **Step 9: Create `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-inter: 'Inter', sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #030712;
  color: #f1f5f9;
  font-family: var(--font-inter), sans-serif;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #0f172a;
}
::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #4f46e5;
}

@layer utilities {
  .text-gradient {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .text-gradient-secondary {
    background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .bg-glass {
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .border-glow {
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.15);
  }
}

section {
  scroll-margin-top: 80px;
}
```

- [ ] **Step 10: Copy the resume PDF into `public/`**

```bash
mkdir -p public
cp "SK_JAVA_DEVELOPER.pdf" "public/SK_JAVA_DEVELOPER.pdf"
```

- [ ] **Step 11: Install dependencies**

Run: `npm install`
Expected: completes with no errors, creates `node_modules/` and `package-lock.json`.

- [ ] **Step 12: Commit**

```bash
git add package.json tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs tailwind.config.ts next-env.d.ts .gitignore app/globals.css public/SK_JAVA_DEVELOPER.pdf package-lock.json
git commit -m "Scaffold Next.js project config and globals.css"
```

---

### Task 2: Navbar component

**Files:**
- Create: `app/components/Navbar.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility from `app/globals.css` (Task 1).
- Produces: `export default function Navbar()` — a fixed nav rendering anchor links `#home #about #skills #experience #projects #expertise #contact`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/Navbar.tsx`**

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gradient">SK</span>
            <span className="hidden sm:inline text-sm text-gray-300">
              · Full Stack Engineer
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  active === link.href
                    ? "text-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="navIndicator"
                    className="absolute left-3 right-3 -bottom-px h-px bg-indigo-400"
                  />
                )}
              </a>
            ))}
            <span className="relative px-3 py-2 text-sm text-gray-600 cursor-not-allowed">
              Blog
              <span className="ml-1.5 text-[10px] align-middle bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded-full">
                Soon
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/SK_JAVA_DEVELOPER.pdf"
              download
              className="hidden sm:inline-flex bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              Resume
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-gray-300 p-2"
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-gray-950/95 backdrop-blur-md border-b border-gray-800/50"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    active === link.href
                      ? "text-indigo-400 bg-gray-900/60"
                      : "text-gray-400"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/SK_JAVA_DEVELOPER.pdf"
                download
                className="mt-2 text-center bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-full"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors reported for `app/components/Navbar.tsx`.

- [ ] **Step 3: Commit**

```bash
git add app/components/Navbar.tsx
git commit -m "Add Navbar component"
```

---

### Task 3: Hero section

**Files:**
- Create: `app/components/HeroSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function HeroSection()` rendering `<section id="home">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/HeroSection.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";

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
  { value: "3", label: "Companies" },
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
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center"
      >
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
          className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto"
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

        <motion.div variants={item} className="mt-10 flex flex-wrap justify-center gap-4">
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
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto"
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/HeroSection.tsx
git commit -m "Add Hero section"
```

---

### Task 4: About section

**Files:**
- Create: `app/components/AboutSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function AboutSection()` rendering `<section id="about">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/AboutSection.tsx`**

```tsx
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
  { year: "Now", event: "Leading microservices, event-driven, and AI-assisted development" },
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
              Today, as a{" "}
              <span className="text-indigo-300">Senior Software Developer at Incedo Inc.</span>, I
              build event-driven workflow systems on Azure, centralized authentication with
              Spring Security and Entra ID, and JSON-driven dynamic forms in React — while
              mentoring engineers and pushing AI-assisted development practices across the team.
            </p>
            <p>
              I care about systems that stay fast and reliable under real load, and about writing
              code other engineers can pick up without a debrief.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href="https://linkedin.com/in/selvakumaran-ramachandran"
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/AboutSection.tsx
git commit -m "Add About section"
```

---

### Task 5: Skills section

**Files:**
- Create: `app/components/SkillsSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function SkillsSection()` rendering `<section id="skills">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/SkillsSection.tsx`**

```tsx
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/SkillsSection.tsx
git commit -m "Add Skills section"
```

---

### Task 6: Experience section

**Files:**
- Create: `app/components/ExperienceSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function ExperienceSection()` rendering `<section id="experience">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/ExperienceSection.tsx`**

```tsx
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
    company: "Incedo Inc.",
    role: "Senior Software Developer",
    period: "Jan 2025 - Present",
    color: "indigo",
    current: true,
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
      "Implemented event-driven architecture with Apache Kafka for real-time, decoupled processing",
      "Cut database and API response times ~30% through query and indexing optimization",
      "Reduced API response time 40% using Redis caching for frequently accessed data",
      "Implemented Retry and Circuit Breaker resilience patterns to improve reliability under failure",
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/ExperienceSection.tsx
git commit -m "Add Experience section"
```

---

### Task 7: Projects section

**Files:**
- Create: `app/components/ProjectsSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function ProjectsSection()` rendering `<section id="projects">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/ProjectsSection.tsx`**

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Project = {
  name: string;
  summary: string;
  status: "Delivered" | "In Progress";
  color: string;
  challenge: string;
  solution: string;
  impact: string[];
  tech: string[];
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
              <motion.button
                key={p.name}
                onClick={() => setSelected(isSelected ? null : p.name)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-left rounded-xl p-6 border transition-colors ${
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
              </motion.button>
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
            <h3 className="text-xl font-semibold text-white mb-6">{selectedProject.name}</h3>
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/ProjectsSection.tsx
git commit -m "Add Projects section"
```

---

### Task 8: Expertise section

**Files:**
- Create: `app/components/ExpertiseSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function ExpertiseSection()` rendering `<section id="expertise">`, imported by `app/page.tsx` in Task 10.

**Note:** every color-derived class (including the dot color) must be a literal string in the `colorMap` table below — do not derive one Tailwind class from another with `.replace()`, since that string wouldn't be visible to Tailwind's static content scanner and would get purged from the production build.

- [ ] **Step 1: Create `app/components/ExpertiseSection.tsx`**

```tsx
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
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/ExpertiseSection.tsx
git commit -m "Add Expertise section"
```

---

### Task 9: Contact section

**Files:**
- Create: `app/components/ContactSection.tsx`

**Interfaces:**
- Consumes: `.text-gradient` utility (Task 1).
- Produces: `export default function ContactSection()` rendering `<section id="contact">`, imported by `app/page.tsx` in Task 10.

- [ ] **Step 1: Create `app/components/ContactSection.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "Email",
    value: "skumaran449@gmail.com",
    href: "mailto:skumaran449@gmail.com",
    color: "indigo",
  },
  {
    label: "LinkedIn",
    value: "selvakumaran-ramachandran",
    href: "https://linkedin.com/in/selvakumaran-ramachandran",
    color: "violet",
  },
  {
    label: "GitHub",
    value: "selvakumaranram",
    href: "https://github.com/selvakumaranram",
    color: "cyan",
  },
  {
    label: "Scaler",
    value: "Academy Profile",
    href: "https://scaler.com/academy/profile",
    color: "emerald",
  },
];

const colorMap: Record<string, string> = {
  indigo: "hover:border-indigo-500/40 hover:text-indigo-400",
  violet: "hover:border-violet-500/40 hover:text-violet-400",
  cyan: "hover:border-cyan-500/40 hover:text-cyan-400",
  emerald: "hover:border-emerald-500/40 hover:text-emerald-400",
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Let&apos;s connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Open to new opportunities — reach out through any of these channels.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`flex items-center justify-between bg-gray-900/60 border border-gray-800/60 rounded-xl p-5 text-gray-300 transition-colors ${colorMap[link.color]}`}
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{link.label}</p>
                <p className="text-sm">{link.value}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          ))}
        </div>

        <motion.a
          href="/SK_JAVA_DEVELOPER.pdf"
          download
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="block w-full text-center text-white font-medium py-4 rounded-xl"
          style={{ background: "linear-gradient(to right, #4f46e5, #7c3aed)" }}
        >
          ⬇ Download Resume
        </motion.a>

        <p className="mt-10 text-center text-sm text-gray-600">
          Chennai, Tamil Nadu, India · © {new Date().getFullYear()} Selvakumaran Ramachandran
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/components/ContactSection.tsx
git commit -m "Add Contact section"
```

---

### Task 10: Root layout and page composition

**Files:**
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

**Interfaces:**
- Consumes: `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `ExpertiseSection`, `ContactSection`, `Navbar` default exports (Tasks 2-9), `app/globals.css` (Task 1).
- Produces: the running site at `/`.

- [ ] **Step 1: Create `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Selvakumaran Ramachandran - Senior Full Stack Engineer",
  description:
    "Senior Full Stack Engineer specializing in Java, Spring Boot, React, Microservices, and Azure cloud-native architecture. 6+ years building scalable, event-driven systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased font-sans`}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Create `app/page.tsx`**

```tsx
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import ExpertiseSection from "./components/ExpertiseSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ExpertiseSection />
      <ContactSection />
    </main>
  );
}
```

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Start dev server and verify the page responds**

Run: `npm run dev` (background), then `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000`
Expected: `200`. Then stop the dev server.

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx app/page.tsx
git commit -m "Compose page from all sections"
```

---

### Task 11: Production build and visual verification

**Files:** none (verification only)

**Interfaces:** none — this task only verifies the output of Tasks 1-10.

- [ ] **Step 1: Run production build**

Run: `npm run build`
Expected: build completes successfully with no type or lint errors, and the output confirms the `/` route was generated.

- [ ] **Step 2: Start the production server**

Run: `npm start` (background)
Expected: server starts on port 3000.

- [ ] **Step 3: Visually verify in a browser**

Open `http://localhost:3000` in a browser (or via the `run` skill) and confirm:
- Hero renders with name, stats, and 3 CTA buttons
- Navbar becomes opaque on scroll and the active-section indicator moves
- About, Skills (tab switching + progress bars), Experience (accordion expand/collapse), Projects (case-study expand), Expertise, and Contact sections all render with the real resume content
- Resume download buttons point to a working `/SK_JAVA_DEVELOPER.pdf`
- No console errors

- [ ] **Step 4: Stop the production server**

Stop the background `npm start` process.

- [ ] **Step 5: Commit any fixes found during visual verification**

If Step 3 surfaces issues, fix them in the relevant component file(s) and commit:

```bash
git add -A
git commit -m "Fix visual issues found during verification"
```

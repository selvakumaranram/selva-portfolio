# Portfolio Website — Design Spec

**Date:** 2026-07-31
**Owner:** Selvakumaran Ramachandran
**Status:** Approved

## Summary

Build a personal portfolio website by implementing `PORTFOLIO_RECREATION_GUIDE.md`
(repo root) verbatim for structure, styling, animation, and tech stack, populated
with real content extracted from `SK_JAVA_DEVELOPER.pdf` and the answers below.
The guide already specifies colors, layout, component boundaries, file structure,
and Framer Motion patterns in full detail — this spec covers only what the guide
leaves open: real content and a few implementation decisions.

## Tech Stack (from guide, unchanged)

Next.js 15 (App Router) + TypeScript + Tailwind CSS 3 + Framer Motion 12, dark-only
theme, Inter font. 7 section components under `app/components/`: `Navbar`,
`HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`,
`ProjectsSection`, `ExpertiseSection`, `ContactSection`.

## Content Mapping

### Hero
- Name: Selvakumaran Ramachandran (last name in gradient)
- Title: Senior Full Stack Engineer
- Tech badges: Java, Spring Boot, React, Microservices, Azure, Kafka, Docker, Kubernetes
- Stats:
  - **6+** Years Experience (Dec 2019 → present, first job to now)
  - **5+** Years Java (Nov 2020 → present)
  - **70%** Efficiency Gains (Workflow-Mailer manual-effort reduction, headline metric)
  - **3** Companies (Incedo, TCS, OASYS Cybernetics)
- Resume button links to `/SK_JAVA_DEVELOPER.pdf` (copied into `public/`)

### About
- Story: career arc from Node/JS API developer → Java full-stack → senior backend/cloud
  engineer doing AI-assisted development
- Strength cards (4): Microservices & Event-Driven Design, Cloud-Native (Azure),
  Performance Optimization, AI-Assisted Engineering
- Career timeline:
  - Dec 2019 — Started career, JS/Node API Developer, OASYS Cybernetics
  - Nov 2020 — Joined TCS as Java Full Stack Developer
  - Jan 2025 — Joined Incedo Inc. as Senior Software Developer
  - Present — Leading microservices, event-driven & AI-assisted development
- Education: Vandayar Engineering College (B.E. Electronics & Communication
  Engineering); Scaler Academy (Full Stack Development, in progress)
- Social links: LinkedIn, GitHub

### Skills (5 tabs)
- **Backend** (indigo): Java, Spring Boot, Spring Security, Spring WebFlux, REST API
- **Frontend** (violet): React, JavaScript, Node.js
- **Cloud & DevOps** (cyan): Azure (Container Apps, Event Grid, Blob Storage, Cosmos
  DB, AD/Entra ID), Docker, Kubernetes, GitHub Actions, Kafka
- **Databases** (emerald): Cosmos DB, Redis, query/index optimization
- **AI & GenAI** (pink): Prompt Engineering, Cursor IDE, Claude AI, ChatGPT, GitHub Copilot
- Proficiency percentages assigned by years of hands-on use and role seniority
  (reasonable estimates, not externally benchmarked)

### Experience (3 companies, accordion timeline)
1. **Incedo Inc.** — Senior Software Developer, Jan 2025–Present (current, indigo).
   Responsibilities from resume: Workflow-Mailer, API-AUTH 2.0, User Profile
   Management Service, Generic PDF Utility, React Dynamic Workflow Form, Azure
   Event Grid architecture, ARM templates, LLD participation, AI-assisted dev tools.
2. **Tata Consultancy Services (TCS)** — Java Full Stack Developer, Nov 2020–Jan 2025
   (violet). Responsibilities: Spring Boot microservices, Spring WebFlux REST APIs,
   Kafka event-driven architecture, Redis caching (40% latency cut), resilience
   patterns, React.js UI, JUnit/Mockito (60% defect reduction), CI/CD with GitHub
   Actions + Docker/Kubernetes, mentoring.
3. **OASYS Cybernetics Pvt. Ltd** — JavaScript/Node API Developer, Dec 2019–Feb 2020
   (cyan). Responsibilities: REST APIs for Tamil Nadu Government HMIS platform,
   Biomedical Waste Management / Operation Theater / Notification Manager modules.

### Projects (5 case-study cards, built from Incedo initiatives)
1. **Workflow-Mailer** — Challenge: manual, error-prone email triggering and event
   processing. Solution: secure webhook + Azure Event Grid async workflow with
   event persistence and retry handling. Impact: ~70% reduction in manual effort.
   Tech: Azure Event Grid, Spring Boot, Webhooks. Status: Delivered.
2. **API-AUTH 2.0** — Challenge: no centralized auth/authorization across services.
   Solution: Spring Security + Azure AD/Entra ID token validation with RBAC.
   Impact: unified secure auth layer. Tech: Spring Security, Azure AD/Entra ID, JWT.
   Status: Delivered.
3. **User Profile Management Service** — Challenge: slow, hard-to-scale profile/
   household management. Solution: Java 17 Spring Boot microservices with
   optimized DB indexing and validation. Impact: ~50% faster performance.
   Tech: Java 17, Spring Boot, DB indexing. Status: Delivered.
4. **Generic PDF Utility** — Challenge: repetitive, one-off PDF template work per
   team. Solution: reusable PDF field-mapping and dynamic template population
   framework integrated with Azure Blob Storage. Impact: reusable across teams,
   cuts new-workflow dev time. Tech: Java, Azure Blob Storage. Status: Delivered.
5. **React Dynamic Workflow Form** — Challenge: static forms couldn't keep up with
   changing business rules. Solution: JSON-driven dynamic forms in React,
   integrated with Camunda Workflow APIs, conditional logic and approvals.
   Impact: configurable forms without redeploys. Tech: React.js, Camunda, REST API.
   Status: In Progress.

### Expertise (6 cards, generic professional framing from skill set)
Microservices, Event-Driven Architecture, Cloud-Native (Azure), Backend/API
Engineering, Full-Stack Development, AI & Agentic Development.

### Contact (4 cards)
Email (skumaran449@gmail.com), LinkedIn (linkedin.com/in/selvakumaran-ramachandran),
GitHub (github.com/selvakumaranram), Scaler (scaler.com/academy/profile).
Resume download CTA. Footer: Chennai, Tamil Nadu, India.

## Decisions Locked In
- Projects section content is generated from the Incedo resume bullets (not
  supplied separately).
- Contact keeps a 4-card grid with a real GitHub link (no phone-card substitution).
- Build stays local only — no deployment step in this pass.

## Out of Scope
- Contact form / backend (guide explicitly specifies links-only, no form)
- Light mode
- Blog (nav shows disabled "Soon" badge per guide)
- Deployment/hosting setup

# SK Portfolio

Personal portfolio website for **Selvakumaran Ramachandran**, a Senior Full Stack
Engineer specializing in Java, Spring Boot, React, Microservices, and Azure
cloud-native architecture.

Built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS**, and
**Framer Motion** — a dark-themed, single-page layout with scroll-triggered
animations, populated entirely with real resume and project data.

## Features

- **Hero** — animated intro with live stats (years of experience, companies, impact metrics)
- **About** — career story, core strengths, and a career timeline
- **Skills** — five tabbed categories (Backend, Frontend, Cloud & DevOps, Databases, AI & GenAI) with animated proficiency bars
- **Experience** — accordion timeline across EPAM Systems, Incedo Inc., Tata Consultancy Services, and OASYS Cybernetics
- **Projects** — expandable case studies (Challenge → Solution → Impact), including Workflow-Mailer, API-AUTH 2.0, AI Pulse, and QuantDesk, each linking out to its GitHub repo where public
- **Expertise** — six core competency areas with supporting detail
- **Contact** — direct links (Email, LinkedIn, GitHub, Scaler) plus a resume download
- **Writing** (`/blog`) — links out to published LinkedIn articles instead of a full custom blog engine
- Fully responsive with a mobile nav menu, zero external images (CSS/SVG only), and no light mode

## Tech Stack

| Layer      | Choice                          |
|------------|----------------------------------|
| Framework  | Next.js 15 (App Router)          |
| Language   | TypeScript                       |
| Styling    | Tailwind CSS 3                   |
| Animation  | Framer Motion 12                 |
| Font       | Inter (`next/font/google`)       |

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start           # serve the production build
npm run lint        # ESLint
npx tsc --noEmit    # type-check
```

## Project Structure

```
app/
├── globals.css              Custom CSS: gradients, glass, scrollbar
├── layout.tsx                Root layout, metadata, Inter font
├── page.tsx                  Home page (composes all sections)
├── blog/
│   └── page.tsx               Writing page (links to LinkedIn articles)
└── components/
    ├── Navbar.tsx
    ├── HeroSection.tsx
    ├── AboutSection.tsx
    ├── SkillsSection.tsx
    ├── ExperienceSection.tsx
    ├── ProjectsSection.tsx
    ├── ExpertiseSection.tsx
    └── ContactSection.tsx
public/
└── SK_JAVA_DEVELOPER.pdf     Downloadable resume
```

## Deployment

Not yet deployed. The project builds to static output and is ready to deploy
on [Vercel](https://vercel.com) (`npx vercel`) or any Node-compatible host.

## Author

**Selvakumaran Ramachandran** — Chennai, Tamil Nadu, India
[LinkedIn](https://www.linkedin.com/in/selvakumaran-ramachandran-b9a585b2) ·
[GitHub](https://github.com/selvakumaranram) ·
skumaran449@gmail.com

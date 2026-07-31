# 🚀 Portfolio Website — Complete Recreation Guide

> **Selvakumaran Ramachandran** — Senior Full Stack Engineer Portfolio  
> Built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**

---

## 📸 Website Preview

### Hero Section
```
┌─────────────────────────────────────────────────────────────┐
│  SK · Full Stack Engineer          [Nav links]  [Resume btn] │
│                                                              │
│         ● Open to New Opportunities                          │
│                                                              │
│              Selvakumaran                                    │
│              Ramachandran   ← gradient purple-to-cyan        │
│          Senior Full Stack Engineer                          │
│                                                              │
│  [Java][Spring Boot][React][Microservices][Azure][Kafka]...  │
│                                                              │
│   [Get In Touch]  [View My Work]  [⬇ Download Resume]        │
│                                                              │
│   10+          5+          3x          4+                    │
│   Years Exp    Years Java  Perf Gains  Companies             │
└─────────────────────────────────────────────────────────────┘
```

### About Section  → Skills Section → Experience Timeline → Projects Grid → Expertise Grid → Contact Cards

---

## 🎨 Complete Theme & Color Palette

### Background Colors
| Role | Hex Color | Tailwind Class |
|------|-----------|----------------|
| Main background | `#030712` | `bg-gray-950` |
| Section background | `#111827` | `bg-gray-900` |
| Card background | `rgba(17,24,39,0.6)` | `bg-gray-900/60` |
| Subtle section overlay | `rgba(17,24,39,0.4)` | `bg-gray-900/40` |
| Input/dark surface | `#1f2937` | `bg-gray-800` |

### Text Colors
| Role | Hex Color | Tailwind Class |
|------|-----------|----------------|
| Primary text | `#f1f5f9` | `text-gray-100` |
| Body text | `#9ca3af` | `text-gray-400` |
| Muted text | `#6b7280` | `text-gray-500` |
| White headings | `#ffffff` | `text-white` |

### Accent Colors (Core Palette)
| Color | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| Indigo | `#6366f1` | `indigo-500` | Primary accent, nav active, buttons |
| Violet | `#8b5cf6` | `violet-500` | Secondary accent, gradient end |
| Cyan | `#06b6d4` | `cyan-500` | Cloud/DevOps, gradient highlight |
| Emerald | `#10b981` | `emerald-400` | Pulse dot, "available" indicator |
| Pink | `#ec4899` | `pink-500` | AI & GenAI section |
| Amber | `#f59e0b` | `amber-500` | Full-stack product section |

### Gradient — Signature Text Gradient
```css
/* Applied via .text-gradient utility class */
background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### Gradient — Secondary
```css
/* Applied via .text-gradient-secondary */
background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
```

### Hero CTA Button Gradient
```css
background: linear-gradient(to right, #4f46e5, #7c3aed); /* indigo-600 to violet-600 */
```

---

## 🏗️ Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | `15.1.6` | React framework with App Router |
| `react` | `^19.0.0` | UI library |
| `react-dom` | `^19.0.0` | DOM rendering |
| `framer-motion` | `^12.0.6` | Animations & transitions |
| `tailwindcss` | `^3.4.1` | Utility-first CSS |
| `typescript` | `^5` | Type safety |
| `postcss` | `^8` | CSS processing |

---

## 📁 Project File Structure

```
simple-dark-portfolio-template/
├── app/
│   ├── globals.css              ← All custom CSS (scrollbar, gradients, glass)
│   ├── layout.tsx               ← Root layout, metadata, Inter font
│   ├── page.tsx                 ← Main page (composes all sections)
│   └── components/
│       ├── Navbar.tsx           ← Fixed top nav, scroll detection, mobile menu
│       ├── HeroSection.tsx      ← Hero with stats, badges, CTA buttons
│       ├── AboutSection.tsx     ← Story, strength cards, career timeline
│       ├── SkillsSection.tsx    ← Tabbed skills with progress bars
│       ├── ExperienceSection.tsx← Accordion timeline of work history
│       ├── ProjectsSection.tsx  ← Project cards with expandable case studies
│       ├── ExpertiseSection.tsx ← Expertise area cards (6 categories)
│       └── ContactSection.tsx   ← Contact links + resume download
├── public/
│   └── SK_JAVA_DEVELOPER.pdf   ← Resume PDF (place your PDF here)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

---

## ⚙️ Complete Setup — Step by Step

### Prerequisites
- **Node.js** v18+ (download from https://nodejs.org)
- **npm** v9+ (comes with Node.js)
- A code editor (VS Code recommended)

### Step 1 — Create project
```bash
# Option A: Clone this exact project
git clone <your-repo-url>
cd simple-dark-portfolio-template

# Option B: Create from scratch with Next.js
npx create-next-app@latest my-portfolio --typescript --tailwind --eslint --app
cd my-portfolio
```

### Step 2 — Install dependencies
```bash
npm install
# Install framer-motion (not included by default)
npm install framer-motion
```

### Step 3 — Copy all source files
Place all the component files from `app/components/` into your project.

### Step 4 — Run locally
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

### Step 5 — Build for production
```bash
npm run build
npm start
```

---

## 🎨 globals.css — Complete CSS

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

/* Custom scrollbar */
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

/* Gradient text utility */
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

/* Section spacing */
section {
  scroll-margin-top: 80px;
}
```

---

## 🧱 tailwind.config.ts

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

---

## 📝 package.json

```json
{
  "name": "simple-portfolio-template",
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
    "eslint": "^9",
    "eslint-config-next": "15.1.6",
    "@eslint/eslintrc": "^3"
  }
}
```

---

## 🖥️ Section-by-Section Design Reference

### 1. Navbar (`Navbar.tsx`)
- **Fixed** top bar, `z-50`
- **Transparent** when at top; becomes `bg-gray-950/90 backdrop-blur-md` on scroll
- Logo: `SK` in gradient text + `· Full Stack Engineer` in gray-300 (hidden on mobile)
- Nav links: gray-400, active link = indigo-400 with underline indicator (`framer-motion layoutId`)
- **Resume button**: `bg-indigo-600` pill, top right
- Mobile: hamburger icon → animated slide-down menu
- **"Blog" link**: disabled with "Soon" badge

### 2. Hero Section (`HeroSection.tsx`)
- Full-height (`min-h-screen`), centered content
- **Ambient glow blobs**: 3 absolutely-positioned blurred circles (indigo, violet, cyan)
- **Grid overlay**: subtle 60px grid using `linear-gradient` at 3% opacity
- **Status badge**: `"Open to New Opportunities"` with pulsing green dot
- **Name**: `text-4xl sm:text-6xl lg:text-7xl font-bold` — last name in gradient
- **Tech badges**: rounded-full pills in `bg-gray-800/70 border-gray-700/50`
- **CTA buttons**: Primary (indigo-600), Secondary (border), Tertiary (indigo border)
- **Stats row**: 4 stats in gradient text + gray-500 labels
- **Scroll indicator**: animated bouncing chevron at bottom
- All animated with `framer-motion` stagger (0.1s delay per item)

### 3. About Section (`AboutSection.tsx`)
- Two-column layout (`lg:grid-cols-2`)
- Left: story paragraphs with highlighted spans (indigo-300, violet-300, cyan-300)
- **Strength cards**: 2×2 grid — icon (indigo-400), title, description
- **Career timeline**: year (indigo monospace) + event, separated by `border-b border-gray-800/50`
- Social links: LinkedIn, GitHub in gray-400 → hover colors

### 4. Skills Section (`SkillsSection.tsx`)
- **5 category tabs**: Backend, Frontend, Cloud & DevOps, Databases, AI & GenAI
- Each category has a unique accent color (indigo, violet, cyan, emerald, pink)
- Active tab: colored badge + colored border
- **Skills grid**: 2 columns, each skill has name + percentage + animated progress bar
- Progress bars animate from 0 to `level%` on mount
- Bottom: flat badge cloud of all skills

### 5. Experience Section (`ExperienceSection.tsx`)
- **Vertical timeline** with colored dots on the left line (`bg-gray-800`)
- Each experience is an **accordion card** (`onClick` to expand/collapse)
- Expanded card shows: responsibilities list + tech badge row + optional highlight badge
- Colors per company: EPAM=indigo, Incedo=violet, TCS=cyan, BOP=emerald, Appstars=amber, others=slate
- Current job has a `current: true` flag with a green "Current" indicator

### 6. Projects Section (`ProjectsSection.tsx`)
- 3-column grid of project cards
- Clicking a card expands an **inline case study panel** below
- Case study shows: Challenge → Solution → Impact bullet points → Tech stack → Architecture flow
- **Status badges**: "In Progress" / "Delivered"
- Each project has a dot color, border highlight, and background tint when selected

### 7. Expertise Section (`ExpertiseSection.tsx`)
- 3-column grid of expertise cards
- Each card: colored icon in a rounded box, title, summary paragraph, 4 bullet points
- **6 areas**: Microservices, Event-Driven, Cloud-Native, Backend/API, Full-Stack, AI & Agentic
- Cards have hover: slight background tint + border glow

### 8. Contact Section (`ContactSection.tsx`)
- **4 contact cards** in a 2×2 grid (Email, LinkedIn, GitHub, Scaler)
- Cards: `bg-gray-900/60` with colored hover borders
- External link arrow icon on each card
- **Resume download CTA**: full-width gradient button (`indigo → violet`)
- Footer line: location + copyright

---

## 🎭 Animation Patterns (Framer Motion)

### Page entry stagger (used in Hero)
```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
// Usage: <motion.div variants={container} initial="hidden" animate="show">
```

### Scroll-triggered reveal (used on every section)
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

### Progress bar animation (Skills)
```tsx
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${skill.level}%` }}
  transition={{ duration: 0.8, delay: i * 0.05, ease: 'easeOut' }}
/>
```

### Navbar entrance
```tsx
<motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6, ease: 'easeOut' }}>
```

---

## 🔧 Customization — How to Make It Your Own

### Change your name & title
**File:** `app/layout.tsx`
```tsx
export const metadata: Metadata = {
  title: 'YOUR NAME - Your Title',
  description: 'Your description here...',
};
```

**File:** `app/components/HeroSection.tsx`
```tsx
// Change these lines:
<motion.h1>YOUR NAME<br/><span className="text-gradient">YOUR LAST NAME</span></motion.h1>
<motion.p>Your Job Title</motion.p>
```

### Change stats
**File:** `app/components/HeroSection.tsx`
```tsx
const stats = [
  { value: '10+', label: 'Years Experience' },
  // Add/edit your own stats
];
```

### Change tech badges in hero
```tsx
const techBadges = ['Your', 'Tech', 'Stack', 'Here'];
```

### Change accent color theme
Replace `indigo` with any Tailwind color (e.g., `emerald`, `blue`, `rose`) in:
- `globals.css` — update gradient hex values
- All component files — find/replace `indigo` → your color

### Add your resume PDF
Place your PDF in `public/` and update all references from `SK_JAVA_DEVELOPER.pdf` to your filename.

### Change contact info
**File:** `app/components/ContactSection.tsx`
```tsx
const contactLinks = [
  { label: 'Email', value: 'your@email.com', href: 'mailto:your@email.com', ... },
  { label: 'LinkedIn', value: 'your-linkedin', href: 'https://linkedin.com/in/...', ... },
  // etc.
];
```

---

## 🔠 Typography

- **Font**: Inter (Google Fonts, loaded via `next/font/google`)
- Loaded as CSS variable `--font-inter`
- Applied globally: `font-family: var(--font-inter), sans-serif`
- Body: `antialiased font-sans`

### Font sizes used
| Element | Tailwind Class |
|---------|---------------|
| Hero name | `text-4xl sm:text-6xl lg:text-7xl` |
| Section headings | `text-3xl sm:text-4xl` |
| Section labels | `text-sm uppercase tracking-widest` |
| Body text | `text-base` or `text-sm` |
| Badges/meta | `text-xs` or `text-sm` |

---

## 📐 Layout Patterns

### Section container
```tsx
<section id="your-section" className="py-24">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* content */}
  </div>
</section>
```

### Section heading block
```tsx
<div className="text-center mb-16">
  <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
    Label
  </p>
  <h2 className="text-3xl sm:text-4xl font-bold text-white">
    Title <span className="text-gradient">Gradient Word</span>
  </h2>
</div>
```

### Card style
```tsx
<div className="bg-gray-900/60 border border-gray-800/60 rounded-xl p-6
                hover:border-indigo-500/30 transition-colors">
```

---

## 🗂️ All Sections & Their IDs

| Section | ID | File |
|---------|-----|------|
| Hero | `#home` | `HeroSection.tsx` |
| About Me | `#about` | `AboutSection.tsx` |
| Skills | `#skills` | `SkillsSection.tsx` |
| Experience | `#experience` | `ExperienceSection.tsx` |
| Projects | `#projects` | `ProjectsSection.tsx` |
| Expertise | `#expertise` | `ExpertiseSection.tsx` |
| Contact | `#contact` | `ContactSection.tsx` |

---

## 📦 Quick Start Commands

```bash
# 1. Clone or download the project
# 2. Install dependencies
npm install

# 3. Start dev server (with Turbopack — very fast)
npm run dev

# 4. Open in browser
# http://localhost:3000

# 5. Build for production
npm run build
npm start

# 6. Deploy to Vercel (free, easiest)
npx vercel
```

---

## 🚀 Free Deployment Options

| Platform | Command | Notes |
|----------|---------|-------|
| **Vercel** (recommended) | `npx vercel` | Best for Next.js, free tier |
| **Netlify** | `npm run build` then drag `out/` folder | Need `next export` config |
| **GitHub Pages** | Requires static export | Add `output: 'export'` to `next.config.ts` |

### Deploy to Vercel in 3 steps
1. Push code to GitHub
2. Go to https://vercel.com → Import Project
3. Select your repo → Deploy (zero config needed)

---

## 🛠️ next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

---

## 📌 Key Design Decisions

1. **Dark-only** — no light mode toggle. Body bg locked to `#030712`
2. **Glass morphism** for Navbar on scroll: `backdrop-blur-md bg-gray-950/90`
3. **Scroll-triggered animations** — every section uses `whileInView` with `viewport={{ once: true }}` so animations only play once
4. **No images** — 100% CSS/SVG icons, no external image dependencies
5. **No form** in Contact section — links only (Email, LinkedIn, GitHub, Scaler)
6. **Ambient blobs** in Hero — `blur-3xl` colored divs, no canvas/WebGL
7. **Section `scroll-margin-top: 80px`** — prevents navbar overlap when scrolling to anchors

---

*Built with ❤️ — Selvakumaran Ramachandran · Chennai, Tamil Nadu, India*

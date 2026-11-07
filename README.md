<div align="center">

# AimXis Services — Gaming Optimization & Performance Platform

**Modern high-performance web platform for competitive gaming optimization, low-latency Windows tuning, and esports system diagnostics**

[![Framework](https://img.shields.io/badge/Next.js-16.2.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.40-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

[**View Live Platform →**](https://github.com/Velvettt-67/Nyx-AimXis)

</div>

---

## ⚡ Overview

**AimXis Services** is a high-performance web platform designed for competitive gamers, esports athletes, and system builders seeking professional PC optimization, input latency reduction, and frame-time stabilization.

Engineered with **Next.js 16**, **React 19**, and **Tailwind CSS v4**, the interface features dynamic scroll-driven choreography, real-time benchmark counters, an interactive comparison matrix, and transparent service configurations.

---

## 🚀 Key Features

- **Dynamic Interactive UI**: Real-time counter animations (`Counter`), fluid scroll-progress tracking (`ScrollProgress`), and custom particle canvas visuals (`ParticleBackground`).
- **Comprehensive Service Tiers**: Detailed breakdowns of OS debloating, interrupt affinity (MSI mode), MMCSS scheduler calibration, and DPC latency tuning.
- **Stock vs. Tuned Comparison**: Interactive benchmark matrix comparing stock Windows 11 defaults against low-latency tuned profiles.
- **Esports Diagnostics Showcase**: Quantifiable metrics highlighting frame pacing, 1% low FPS stabilization, and input delay reductions.
- **Discord & Community Bridge**: Integrated social gateway connecting players directly to configuration support and live staff.
- **Modern Responsive Architecture**: Fluid layouts optimized across ultra-wide desktop monitors down to mobile viewports.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16.2 (App Router), React 19.2 |
| **Animation** | Framer Motion 12.40 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/postcss`), PostCSS |
| **Icons** | Lucide React |
| **Type System** | TypeScript 5 (Strict Mode) |
| **Linting** | ESLint 9 |

---

## 📂 Project Architecture

```
nyx-aimxis/
├── public/                 # Static branding, favicons, illustrations
├── src/
│   └── app/
│       ├── api/            # API endpoints & contact handler
│       ├── components/     # High-fidelity page modules
│       │   ├── AnimatedSection.tsx     # Viewport-triggered motion wrapper
│       │   ├── ComparisonTable.tsx     # Stock vs. AimXis benchmark matrix
│       │   ├── Contact.tsx             # Inquiry & client routing form
│       │   ├── CTA.tsx                 # Final conversion banner
│       │   ├── DiscordSection.tsx      # Community invite gateway
│       │   ├── FAQ.tsx                 # Interactive accordion QA
│       │   ├── Footer.tsx              # Brand navigation & copyright
│       │   ├── GuaranteeSection.tsx    # Safety & restore point guarantees
│       │   ├── Hero.tsx                # Hero banner with real-time stats
│       │   ├── Navigation.tsx          # Responsive sticky navigation bar
│       │   ├── ParticleBackground.tsx  # Ambient floating canvas particles
│       │   ├── PerformanceResults.tsx  # Benchmark metrics & telemetry cards
│       │   ├── Pricing.tsx             # Service packages & tier comparison
│       │   ├── ScrollProgress.tsx      # Top viewport reading tracker
│       │   ├── Services.tsx            # Modular optimization capabilities
│       │   ├── Testimonials.tsx        # Verified player reviews
│       │   └── Toast.tsx               # Non-blocking notification toasts
│       ├── globals.css     # Tailwind v4 directives & root color variables
│       ├── layout.tsx      # App wrapper & SEO metadata
│       └── page.tsx        # Single-page application composer
├── eslint.config.mjs       # Modern ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies & build scripts
├── postcss.config.mjs      # PostCSS processor config
└── tsconfig.json           # TypeScript configuration
```

---

## 💻 Getting Started

### Prerequisites

- Node.js `20.x` or later
- npm, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/Velvettt-67/Nyx-AimXis.git

# Navigate into project directory
cd Nyx-AimXis

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### Production Build

```bash
# Build optimized production bundle
npm run build

# Start local production server
npm start
```

---

## 👤 Author

**Rohit Kanwal (Velvet)**
- Portfolio: [velvet-portfolio.vercel.app](https://velvet-portfolio.vercel.app/)
- GitHub: [@Velvettt-67](https://github.com/Velvettt-67)
- LinkedIn: [Rohit Kanwal](https://www.linkedin.com/in/rohit-kanwal-003a75431/)
- X: [@nyx_velvet67](https://x.com/nyx_velvet67)
- Discord Community: [Love Pixel Discord](https://discord.gg/lovepixel)

<div align="center">

# MathiasS<span style="color:#10b981">.</span> — Software Quality Assurance Portfolio

**Interactive personal portfolio of Mathias Sebastian — Software Quality Assurance Analyst specializing in Manual & Automation Testing (Playwright JS, Maestro TS) and AI-Assisted QA Workflows.**

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-GitHub_Pages-10b981?style=for-the-badge&logo=githubpages&logoColor=white)](https://mathiasbstn.github.io/portofolio/)
[![Version](https://img.shields.io/badge/Release-v1.0.0-0f172a?style=for-the-badge)](https://github.com/mathiasbstn/portofolio)
[![React](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

</div>

---

## Overview

Designed with a **light-first, editorial, and HR-friendly** aesthetic, this portfolio highlights real-world Quality Assurance experience across **gaming, healthcare, and financial platforms**—going beyond a static resume to showcase how I approach software quality, bug reporting, SDLC methodologies, and practical AI workflow optimization.

---

## Key Highlights

- **Real QA Case Studies & Interactive Detail Modal** — Covers production platforms (**Dunia Games — Telkomsel**, **Teman Bumil & Teman Diabetes**, **Astra Credit Companies / Berijalan**) plus a proactive **AI-Assisted Test Case Initiative (`n8n + Gemini → Jira`)**, complete with category filtering and an on-demand detail modal.
- **QA Methodologies & Structured Bug Reporting** — Interactive showcase illustrating hands-on experience across **Agile Feature Dev (10-day Sprint)**, **Ops QA (5-day Mini Sprint)**, and **Waterfall**, alongside a complete Jira-style Bug Report format (Severity, Priority, Environment, Precondition, Steps to Reproduce, Expected vs Actual, and Evidence).
- **Smooth Motion & Tactile Interactions**:
  - **Circular Radial View Transitions** for both **Light ↔ Dark Mode** and **English ↔ Indonesian (`EN / ID`)** switching.
  - **Zero-rerender Cursor Spotlight** cards and ambient pointer glow powered by direct DOM refs + `requestAnimationFrame`.
  - **Blur-to-Sharp Scroll Reveals** (`IntersectionObserver`) and a minimal desktop **Vertical Scroll Progress Rail**.
- **Performance-First Architecture**:
  - **Lazy Loading & Code Splitting** via `React.lazy`, `Suspense`, and a custom `LazySection` viewport loader (`CaseStudyModal` loads only when clicked; `QAArtifactsShowcase` loads right before scrolling into view).
  - Vendor chunk separation (`react-vendor`, `icons`), `loading="lazy"` on below-the-fold brand assets, and `fetchPriority="high"` on the hero portrait.
  - Relative Vite base (`./`) + GitHub Actions workflow ready for one-click **GitHub Pages** deployment.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19 + TypeScript | Strictly typed, modular component architecture |
| **Styling** | Tailwind CSS v4 | Light-first responsive design system & smooth Dark Mode |
| **Build Tool** | Vite 6 | Instant HMR, custom dev banner, optimized chunk splitting |
| **Icons** | Lucide React | Crisp, consistent UI iconography |
| **Deployment** | GitHub Actions → GitHub Pages | Automated CI/CD build & publish on push to `main` |

---

## Project Structure

```text
portofolio/
├── .github/workflows/
│   └── deploy.yml                  # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── profile.jpg                 # Local studio portrait
│   └── logos/                      # Uniform local company & product logos
│       ├── acc.png
│       ├── berijalan.png
│       ├── dunia-games.jpg
│       ├── gue.jpg
│       ├── salt.png
│       ├── teman-bumil.png
│       └── teman-diabetes.png
├── src/
│   ├── components/
│   │   ├── AmbientCursorGlow.tsx   # Zero-rerender rAF ambient spotlight
│   │   ├── BrandLogos.tsx          # Unified lazy-loaded logo tiles
│   │   ├── CaseStudyBanner.tsx     # Data-driven project header banners
│   │   ├── CaseStudyModal.tsx      # On-demand project detail modal (lazy)
│   │   ├── LazySection.tsx         # Viewport-triggered Suspense loader
│   │   ├── QAArtifactsShowcase.tsx # SDLC, Jira Bug Report & AI tabs (lazy)
│   │   ├── Reveal.tsx              # IntersectionObserver scroll reveal
│   │   ├── ScrollSideIcons.tsx     # Desktop scroll progress rail & back-to-top
│   │   └── SpotlightCard.tsx       # Tactile cursor-following spotlight card
│   ├── data/
│   │   └── portfolio.ts            # Single source of truth (EN & ID content)
│   ├── App.tsx                     # Main page layout & View Transitions
│   ├── index.css                   # Theme tokens & motion keyframes
│   └── main.tsx                    # React entry point
├── index.html                      # Plus Jakarta Sans font & MS. SVG favicon
├── vite.config.ts                  # Custom Chrome auto-open banner & chunks
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` (recommended `v20+` or `v22+`)
- **npm** `v9+`

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/mathiasbstn/portofolio.git
cd portofolio

# 2. Install dependencies
npm install

# 3. Start local dev server (prints status banner & opens in Google Chrome)
npm run dev
```

### Build & Preview Production

```bash
# Type-check & create optimized production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying to GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Push to the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Your portfolio will automatically build and publish to `https://mathiasbstn.github.io/portofolio/`.

---

## Connect

- **LinkedIn:** [linkedin.com/in/mathiassebastian](https://www.linkedin.com/in/mathiassebastian/)
- **Email:** [mathiassbastian@gmail.com](mailto:mathiassbastian@gmail.com)

---

<div align="center">

<sub>Built with React, TypeScript & Tailwind CSS · Crafted using an AI-assisted workflow</sub><br />
<sub>All company names, product names, and logos are trademarks™ or registered® trademarks of their respective holders. Use of them is solely to represent past work experience and does not imply any affiliation with or endorsement by them.</sub><br />
<sub>© 2027 <strong>Mathias Sebastian</strong></sub>

</div>

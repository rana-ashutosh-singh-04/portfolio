# Rana Ashutosh Singh — Developer Portfolio

![React](https://img.shields.io/badge/React-18-141417?style=flat-square&logo=react&logoColor=FF6B2C)
![Vite](https://img.shields.io/badge/Vite-5-141417?style=flat-square&logo=vite&logoColor=FF6B2C)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-141417?style=flat-square&logo=tailwindcss&logoColor=FF6B2C)
![Vitest](https://img.shields.io/badge/Vitest-18%2F18_passing-141417?style=flat-square&logo=vitest&logoColor=38D399)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-141417?style=flat-square&logo=vercel&logoColor=F5F5F7)

Personal developer portfolio for **Rana Ashutosh Singh** (B.Tech CSE Undergraduate, 5th Semester, Java & Full-Stack MERN Engineer) engineered under a full **6-Phase SDLC** with modular React architecture, pure unit-tested utilities, and zero-lag 60fps Canvas 2D animations.

---

## Highlights (9 Interactive Sections)
1. **Hero & Exact ATS Resume Pass-Through:** Editorial split hero, availability status, 4-metric stats strip, and direct byte-for-byte view/download of `public/resume.pdf`.
2. **Interactive VS Code Workspace:** Full-viewport IDE shell with Activity Bar switching (`Explorer`, `Source Control`, `Extensions`), closeable tabs, `⌘P` quick filter, and single-pass syntax highlighting.
3. **Live CPU & OS Threading Kernel:** Calm silicon packet visualizer (`RANA-CPU ALU` + 4 cores) that pauses off-screen via `IntersectionObserver`.
4. **Featured Technical Projects:** Google Flow-style capability switcher showcasing **Zerodha Clone**, **WanderLust**, and **Finova**.
5. **Digital Number Universe (DSA):** Cursor-reactive Canvas 2D glyph matrix, `500+` problems / `25+` rated contests, TCS CodeVita 2026 badge, and direct coding profile links.
6. **Hover-Driven Timeline:** Single-step ~950ms hover-to-advance storytelling stage covering internships, NPTEL IIT Kharagpur (73%), MANIT CODECRUX 2.0, and Apna College training.
7. **Ask Ashutosh AI:** Conversational interface with quick-start prompt chips and simulated word-by-word streaming over a deterministic resume knowledge engine.
8. **Subway Code Runner:** 60fps 3D-perspective mini-game with animated running character model, `Jump ↑`, `Slide ↓`, `SURFACE` → `SUBWAY` tunnel transition, and optional Theater Modal view.
9. **Validated Contact Form & Editorial Footer:** Pure client-side validation, one-click copy email, social links, and full-width wordmark.

---

## Architecture

```text
src/
├── data/          # Single source of truth (profile, IDE files, skills, projects, DSA, AI, game)
├── hooks/         # Stateful logic (Lenis scroll, offscreen pause, IDE, AI chat, Subway Runner)
├── utils/         # Pure testable modules + __tests__/ (Vitest)
├── components/
│   ├── layout/    # Navbar, ChapterRail, Footer
│   ├── ui/        # Button, Toast, SectionContainer
│   └── sections/  # All 9 portfolio sections (<150 lines each where practical)
└── styles/        # tokens.css (palette, VS Code syntax, @media print) + index.css
```

---

## SDLC Documentation (`/docs`)
- [Software Requirements Specification (SRS)](./docs/01-SRS.md)
- [High-Level & Low-Level Design (HLD/LLD)](./docs/02-HLD-LLD.md)
- [Architecture Decision Records (ADR)](./docs/03-ADR.md)
- [QA & Test Report](./docs/04-TEST-REPORT.md)
- [Release Changelog](./CHANGELOG.md)

---

## Local Setup & Scripts

```bash
git clone https://github.com/rana-ashutosh-singh-04/portfolio.git
cd portfolio
npm install

npm run dev      # Start Vite dev server
npm test         # Run Vitest unit tests (18/18 passing)
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

---

## Deployment Workflow (Vercel + GitHub)
- **Feature branches** (`feat/*`, `test/*`, `chore/*`) merge into **`dev`**.
- **Preview Deployments** run automatically on Pull Requests targeting `main`.
- **Production Deployment** triggers on merges into **`main`** (serving `dist/`, with `/resume.pdf` passed through untouched via `vercel.json`).

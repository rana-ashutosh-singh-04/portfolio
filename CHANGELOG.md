# Changelog

All notable changes to **Rana Ashutosh Singh — Developer Portfolio** are documented here following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [1.0.0] — 2026-12-29

### Added
- **Phase 1 & 2 (Docs & Scaffold):** Added `docs/01-SRS.md`, `docs/02-HLD-LLD.md`, `docs/03-ADR.md`, Vite + React 18 + Tailwind CSS scaffold, CSS custom property design tokens, exact `public/resume.pdf`, and all `src/data/*.js` modules.
- **Phase 3 (9 Interactive Sections):**
  - `feat/01-layout-smooth-scroll`: Lenis smooth scroll, `Navbar`, `ChapterRail`, `Button`, `Toast`, `SectionContainer`.
  - `feat/02-hero-resume`: Editorial Hero, exact PDF `ResumePreviewCard`, `StatsStrip`.
  - `feat/03-vscode-workspace`: Interactive VS Code shell with Activity Bar switching, top-anchored Explorer tree, closeable tabs, `⌘P` filter, and single-pass `syntaxHighlighter`.
  - `feat/04-os-skills`: Calm `RANA-CPU ALU` Canvas visualizer (`useInViewPause`) and 4 filterable OS thread panels.
  - `feat/05-projects-showcase`: **Zerodha Clone**, **WanderLust**, and **Finova** Google Flow capability switcher.
  - `feat/06-dsa-universe`: Cursor-reactive Canvas 2D glyph matrix, `500+` / `25+` metrics, TCS CodeVita 2026 badge, and profile links.
  - `feat/07-story-timeline`: Hover-driven storytelling timeline with single-step ~950ms `HoverAdvanceButton`.
  - `feat/08-ask-ashutosh-ai`: Streaming conversational assistant backed by `aiMatcher`.
  - `feat/09-mini-game`: 60fps **Subway Code Runner** with animated running model, `Jump ↑`, `Slide ↓`, underground `SUBWAY` tunnel phase, Theater Modal, and `localStorage` best score.
  - `feat/10-contact-footer`: Validated contact form (`formValidator`), copy-email action, and editorial `Footer`.
- **Phase 4 (QA & Testing):** Added 4 Vitest unit test suites (`18/18` passing) and `docs/04-TEST-REPORT.md`.
- **Phase 5 (Deployment & SEO):** Added `public/favicon.svg`, OpenGraph/Twitter meta tags, `vercel.json` headers/rewrites, and recruiter-ready `README.md`.

---

## Maintenance Checklist (Future `v1.1.0` Updates)
- [ ] Update contest count / DSA problem total in `src/data/profile.js` and `src/data/dsa.js`.
- [ ] Add new projects to `src/data/projects.js` and new certificates to `src/data/timeline.js`.
- [ ] Replace `public/resume.pdf` with the latest ATS-formatted PDF whenever updated.
- [ ] Run `npm test && npm run build`, commit via `feat/*` → `dev` → `main`, and tag `v1.1.0`.

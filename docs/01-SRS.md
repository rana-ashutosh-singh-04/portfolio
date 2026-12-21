# Software Requirements Specification (SRS)
**Project:** Rana Ashutosh Singh — Personal Developer Portfolio  
**Document ID:** `docs/01-SRS.md`  
**Phase:** 1 — Planning & Requirements Analysis  
**Version:** 1.0.0  

---

## 1. Project Scope & Purpose
This project is a high-performance, dark-mode personal developer portfolio for **Rana Ashutosh Singh** (B.Tech CSE Undergraduate, 5th Semester, Java & Full-Stack MERN Engineer). It unifies editorial typography, an interactive developer workspace, live systems visualization, technical case-study switchers, algorithmic metrics, an interactive knowledge-base assistant, and an arcade mini-game into one cohesive 60fps web application.

### Out of Scope (v1.0.0)
- Server-side database or authenticated CMS admin panel.
- Paid external LLM API proxy server (optional adapter hook only).
- Multi-user accounts or real-time brokerage/finance backend execution inside portfolio previews.

---

## 2. Target Audience & User Personas
1. **Software Engineering Recruiter / Talent Acquisition (Primary):** Needs immediate clarity on degree, CGPA (`7.3`), tech stack (`Java` + `MERN`), shipped projects, and one-click download of the exact untouched 2-page ATS-formatted PDF resume.
2. **Engineering Manager / Technical Interviewer:** Evaluates code quality, clean component architecture, GitHub repositories (`Zerodha Clone`, `WanderLust`, `Finova`), CS fundamentals (`DSA`, `OOP`, `DBMS`, `OS`), and problem-solving depth (`500+` problems, `25+` rated contests).
3. **TCS CodeVita / Contest Evaluator:** Inspects competitive programming profiles (`LeetCode`, `CodeChef`) and algorithmic focus.

---

## 3. Functional Requirements (`FR-01` – `FR-09`)

| ID | Section | Requirement Description |
| :--- | :--- | :--- |
| **FR-01** | Hero & Resume Preview | Display full name, role (`B.Tech CSE Undergraduate \| Java & Full-Stack MERN Engineer`), availability pill (`Open to SWE Roles & TCS CodeVita 2026`), quick stats strip (`500+`, `25+`, `03`, `7.3`), and an inline Resume Preview Card. Clicking **Download PDF** downloads the exact static `public/resume.pdf` untouched; **View in Browser** opens it directly (with a clean white `@media print` ATS fallback). |
| **FR-02** | Interactive VS Code IDE | Full-viewport dark VS Code shell featuring Activity Bar view switching (`Explorer`, `Source Control`, `Extensions`), top-anchored Explorer tree (`about.java`, `education.json`, `stack.config.js`, `contact.sh`), openable/closable tabs, quick-open filter (`⌘P`), line-numbered syntax-highlighted code viewer (single-pass tokenizer), copy-file & copy-email actions, and status bar. |
| **FR-03** | Live CPU & OS Threading | Layer 9-inspired live CPU pipeline visualizer (`RANA-CPU ALU` + 4 silicon core traces with calm, unhurried packet flow and `1.4s` telemetry ticker) paired with 4 filterable/hoverable thread panels (`Core Languages`, `Full-Stack MERN`, `Systems & Databases`, `DevOps & Tooling`). |
| **FR-04** | Featured Projects Showcase | Display **Zerodha Clone**, **WanderLust**, and **Finova** with scroll-linked reveals, Google Flow-inspired capability switcher tabs (`Architecture`, `Auth & Data`, `Deployment`), peeking depth stack, previous/next controls, stack chips, and verified GitHub / live Vercel links. |
| **FR-05** | Digital Number Universe (DSA) | Cursor-reactive HTML5 Canvas 2D binary/algorithmic glyph matrix behind high-contrast metric cards (`500+` Algorithmic Problems, `25+` Rated Contests), TCS CodeVita badge, and direct profile cards for **LeetCode**, **CodeChef**, and **GitHub**. |
| **FR-06** | Hover Storytelling Timeline | Chapter-based interactive credential timeline (**Ramraj Tech Java Internship**, **NPTEL IIT Kharagpur Blockchain 73%**, **MANIT CODECRUX 2.0**, **Apna College DSA in Java**, **Apna College MERN Stack**). Hovering milestone cards selects them immediately; hovering the `Hover to Advance Chapter` button fills a ~1s indicator and advances **once per hover** (with click/tap support for touchscreens). |
| **FR-07** | "Ask Ashutosh AI" Assistant | Conversational UI with quick-start prompt chips (`Summarize Rana's tech stack`, `Tell me about the Zerodha Clone`, `What are his DSA stats?`, `Why hire Rana for an SWE role?`), streaming/typing response reveal, and a client-side knowledge engine backed by `src/data/aiKnowledge.js`. |
| **FR-08** | Subway Code Runner Mini-Game | 30-second 60fps 3D-perspective runner (`Surface` → `Subway` underground tunnel) featuring an animated running character model (`Jump ↑`, `Slide ↓`, 3-lane steering via pointer/swipe/keyboard/HUD buttons), `🪙` coins & `💎` gems, `JUMP ↑` hurdles, `SLIDE ↓` overhead beams, `SUBWAY` blocks, optional **Theater Modal** toggle, `localStorage` best score, and quick-contact/resume perk unlock. |
| **FR-09** | Contact Form & Editorial Footer | Validated contact form (Name, Email, Subject/Role, Message) with instant status feedback, copy-email action (`singhranaashutosh6@gmail.com`), contact metadata (`Bhopal, India`, `+91 6202285568`, `ranaashutoshsinghrajput.vercel.app`), social links, and full-width editorial wordmark footer. |

---

## 4. Non-Functional Requirements (`NFR-01` – `NFR-06`)
- **NFR-01 (60fps Performance):** Lenis smooth scroll + GPU-composited animations (`transform`, `opacity` only). All HTML5 Canvases pause via `IntersectionObserver` when off-screen, and heavy track backgrounds/sprites use offscreen canvas caching.
- **NFR-02 (Lighthouse Targets):** Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90.
- **NFR-03 (Accessibility & Keyboard):** Full keyboard navigation across IDE tabs, project switchers, timeline chapters, AI composer, game controls (without accidental page scroll during active play), and modal dialogs (`Escape` / backdrop close). Respect `prefers-reduced-motion`.
- **NFR-04 (Responsiveness):** Clean layout adaptation across mobile (`360px+`), tablet (`768px+`), and desktop (`1280px+`).
- **NFR-05 (Maintainability & 150-Line Cap):** Every React component stays under ~150 lines; 100% of portfolio content lives in `src/data/`.
- **NFR-06 (Bundle Budget):** Lightweight dependency footprint (React, Vite, Tailwind CSS, Framer Motion, Lenis, Lucide React); zero Three.js/heavy 3D runtime bloat.

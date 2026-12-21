# Architecture Decision Records (ADR)
**Project:** Rana Ashutosh Singh — Personal Developer Portfolio  
**Document ID:** `docs/03-ADR.md`  
**Phase:** 2 — System & UI Architecture  

---

## ADR-001: Vite + React over Next.js / Create React App
- **Status:** Accepted
- **Context:** The portfolio is a single-page interactive showcase with client-side Canvas animations, virtual IDE tabs, and static resume/project data.
- **Decision:** Use **Vite + React 18** instead of Next.js or CRA.
- **Consequences:** Sub-second HMR during development, minimal client bundle without SSR hydration overhead, and instant static CDN deployment on Vercel.

---

## ADR-002: Tailwind CSS + CSS Custom Properties (`tokens.css`)
- **Status:** Accepted
- **Context:** All 9 sections draw from diverse visual references (editorial, VS Code, OS kernel, Google Flow, Subway Runner) and must remain visually unified.
- **Decision:** Centralize `#0A0A0B`, `#141417`, `#232329`, `#F5F5F7`, `#FF6B2C`, and VS Code syntax tokens in `src/styles/tokens.css`, mapped into `tailwind.config.js`.
- **Consequences:** Zero visual drift between sections and clean print isolation (`@media print`).

---

## ADR-003: Lenis Smooth Scroll + GPU-Only Framer Motion
- **Status:** Accepted
- **Context:** Reference sites (`labs.griflan.com`, `sumslab.com`, `ysuriadesign.co`) rely on smooth scroll comfort without mobile jank.
- **Decision:** Use **Lenis** for inertia scrolling and **Framer Motion** restricted strictly to `transform` and `opacity` properties, respecting `prefers-reduced-motion`.
- **Consequences:** Consistent 60fps transitions without layout thrashing.

---

## ADR-004: Cached HTML5 Canvas 2D over Three.js / WebGL
- **Status:** Accepted
- **Context:** Sections 03 (CPU Bus), 05 (Number Universe), and 08 (Subway Code Runner) require real-time graphics without bloating the JS bundle or heating mobile GPUs.
- **Decision:** Implement all three animations with lightweight **HTML5 Canvas 2D** using offscreen background/sprite caching and `IntersectionObserver` pausing when off-screen.
- **Consequences:** Zero Three.js bundle weight (~500KB+ saved) and locked 60fps rendering even on integrated laptop GPUs.

---

## ADR-005: Client-Side Knowledge Engine for "Ask Ashutosh AI"
- **Status:** Accepted
- **Context:** Recruiters expect instant answers about Rana's stack, projects, and DSA stats without API latency, rate limits, or exposed API keys.
- **Decision:** Power `useAiChat` with a pure, unit-testable keyword/intent matcher (`src/utils/aiMatcher.js`) over `src/data/aiKnowledge.js`, while exposing an async adapter signature for future LLM API integration.
- **Consequences:** Zero runtime cost, deterministic interview-explainable logic, and instant simulated streaming UX.

---

## ADR-006: Exact `public/resume.pdf` Pass-Through + White ATS Print Fallback
- **Status:** Accepted
- **Context:** Generating a PDF from dark-mode HTML (`window.print()`) alters the ATS formatting of the candidate's verified 2-page PDF resume.
- **Decision:** Serve the exact untouched PDF at `public/resume.pdf` for direct download (`Rana_Ashutosh_Singh_Resume.pdf`) and inline tab viewing, keeping a clean white `@media print` modal strictly as a fallback.
- **Consequences:** 100% ATS layout fidelity preserved byte-for-byte.

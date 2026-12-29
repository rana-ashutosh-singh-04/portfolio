# QA & Test Report
**Project:** Rana Ashutosh Singh — Personal Developer Portfolio  
**Document ID:** `docs/04-TEST-REPORT.md`  
**Phase:** 4 — Testing, Accessibility & Performance QA  

---

## 1. Automated Unit Test Summary (Vitest v2.1.9)
Command executed: `npm test` (`vitest run`, `node` environment)

| Test Suite | Tests | Status | Duration |
| :--- | :---: | :---: | :---: |
| `src/utils/__tests__/aiMatcher.test.js` | 5 | PASS | 4ms |
| `src/utils/__tests__/runnerPhysics.test.js` | 5 | PASS | 5ms |
| `src/utils/__tests__/formValidator.test.js` | 5 | PASS | 6ms |
| `src/utils/__tests__/syntaxHighlighter.test.js` | 3 | PASS | 5ms |
| **Total** | **18** | **18 / 18 PASS** | **1.09s** |

### Production Bundle Check
Command executed: `npm run build` (`vite v5.4.21`)
- `dist/index.html`: `1.05 kB` (gzip `0.56 kB`)
- `dist/assets/index-*.css`: `25.54 kB` (gzip `5.85 kB`)
- `dist/assets/index-*.js`: `371.38 kB` (gzip `116.89 kB`)
- Build status: **PASS** (`5.85s`, zero errors)

---

## 2. Key Edge Cases Verified & Resolved
1. **Syntax Highlighter Double-Match Regression:** Early regex chaining matched the keyword `class` inside generated `<span class="...">` markup. Replaced with a single-pass tokenizer (`src/utils/syntaxHighlighter.js`) and covered by `syntaxHighlighter.test.js`.
2. **VS Code Sidebar Layout Gap:** `justify-content: space-between` pushed the Explorer file tree to the middle of the sidebar. Fixed using `mt-auto` strictly on the bottom objective card (`IdeSidebar.jsx`).
3. **CPU-ALU Packet Pacing:** Slowed packet velocity (~4×) and relaxed the telemetry ticker to `1.4s` for comfortable reading; off-screen Canvas loops pause via `useInViewPause`.
4. **Experience Timeline Rapid Auto-Cycling:** Hovering `Hover to Advance Chapter` previously looped continuously. Fixed to stop the timer cleanly after one ~950ms fill and single chapter advance (`HoverAdvanceButton.jsx`).
5. **Subway Code Runner Performance & Keyboard Scroll:** Added offscreen `bgCache` / sprite caching, delta-time physics, and `e.preventDefault()` on arrow/`Space` keys only while actively playing.
6. **ATS Resume Fidelity:** Verified exact byte-for-byte static asset pass-through at `public/resume.pdf` (`141,415` bytes) plus isolated white A4 `@media print` CSS.

---

## 3. Accessibility & Cross-Device Manual QA Checklist
- [ ] **Keyboard Navigation:** Tab through `Navbar`, `IdeSidebar`, `IdeEditorPane` tabs, `ProjectsSection` pills/tabs, `TimelineSection` nodes, `AskAiSection` composer, and `ContactSection` form.
- [ ] **Reduced Motion:** Enable OS reduced-motion setting and verify Lenis inertia scroll gracefully falls back to native scrolling.
- [ ] **Responsive Breakpoints:** Verify clean single-column stacking at `360px` (mobile), `768px` (tablet), and balanced multi-column grids at `1280px+` (desktop).
- [ ] **Lighthouse Audit (Post-Deploy):** Run Chrome DevTools Lighthouse on the deployed Vercel URL and verify targets: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90.

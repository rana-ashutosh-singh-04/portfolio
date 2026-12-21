# High-Level & Low-Level Design (HLD / LLD)
**Project:** Rana Ashutosh Singh — Personal Developer Portfolio  
**Document ID:** `docs/02-HLD-LLD.md`  
**Phase:** 2 — System & UI Architecture  

---

## 1. Repository Directory Tree

```text
rana-ashutosh-portfolio/
├── docs/
│   ├── 01-SRS.md
│   ├── 02-HLD-LLD.md
│   ├── 03-ADR.md
│   └── 04-TEST-REPORT.md           # Added in Phase 4
├── public/
│   └── resume.pdf                  # Exact untouched 2-page ATS PDF
├── src/
│   ├── data/
│   │   ├── profile.js              # Hero, Resume, Stats, Contact & Socials
│   │   ├── ideFiles.js             # VS Code virtual file contents & sidebar metadata
│   │   ├── skills.js               # CPU cores, pipeline instructions & skill chips
│   │   ├── projects.js             # Zerodha Clone, WanderLust, Finova + Flow tabs
│   │   ├── dsa.js                  # 500+ DSA stats, CodeVita badge & coding profiles
│   │   ├── timeline.js             # 5 verified internship & certification chapters
│   │   ├── aiKnowledge.js          # Prompt chips, keyword matcher & structured replies
│   │   └── gameConfig.js           # Subway Code Runner constants & zone timings
│   ├── hooks/
│   │   ├── useLenisScroll.js       # Smooth scroll + chapter progress tracking
│   │   ├── useInViewPause.js       # IntersectionObserver hook to pause offscreen Canvas
│   │   ├── useIdeWorkspace.js      # Open tabs, active file, search filter & sidebar state
│   │   ├── useAiChat.js            # Conversation messages, streaming effect & matcher
│   │   └── useSubwayRunner.js      # 60fps delta-time game loop, jump/slide & collision
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Sticky top bento nav + active chapter counter
│   │   │   ├── ChapterRail.jsx     # Minimal right vertical 01-09 index
│   │   │   └── Footer.jsx          # Social links + oversized editorial wordmark
│   │   ├── ui/
│   │   │   ├── SectionContainer.jsx# Unified spacing, chapter registration & reveal
│   │   │   ├── Button.jsx          # Primary burnt-orange, ghost & split pill variants
│   │   │   ├── Toast.jsx           # Lightweight clipboard & feedback toast
│   │   │   └── ResumeModal.jsx     # Browser fallback modal & print isolation wrapper
│   │   └── sections/
│   │       ├── HeroSection.jsx     # Hero + ResumePreviewCard + StatsStrip
│   │       ├── ResumePreviewCard.jsx
│   │       ├── IdeSection.jsx      # VS Code shell composition (<150 lines)
│   │       ├── IdeSidebar.jsx      # Activity Bar + Explorer / Git / Extensions views
│   │       ├── IdeEditorPane.jsx   # Tabs, breadcrumb, single-pass syntax code view
│   │       ├── OsSkillsSection.jsx # Live CPU Canvas + 4 ThreadCoreCard items
│   │       ├── CpuBusCanvas.jsx    # Calm silicon packet & ALU visualizer
│   │       ├── ProjectsSection.jsx # Google Flow switcher + CapabilityCard
│   │       ├── DsaSection.jsx      # Number Universe Canvas + MetricCards + Profiles
│   │       ├── TimelineSection.jsx # Hover-driven milestones + HoverAdvanceButton
│   │       ├── AskAiSection.jsx    # Chat container + MessageBubble + QuickPrompts
│   │       ├── MiniGameSection.jsx # Subway Code Runner HUD, Canvas & Controls
│   │       └── ContactSection.jsx  # Validated contact form + direct contact rows
│   ├── utils/
│   │   ├── syntaxHighlighter.js    # Single-pass tokenizer (no nested tag collision)
│   │   ├── aiMatcher.js            # Pure testable query-to-knowledge matcher
│   │   ├── formValidator.js        # Pure testable contact form validation
│   │   └── runnerPhysics.js        # Pure testable projection & collision helpers
│   ├── styles/
│   │   ├── tokens.css              # Design tokens, VS Code colors & @media print ATS rules
│   │   └── index.css               # Tailwind layers & dark scrollbar utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 2. React Component Hierarchy & 150-Line Cap Strategy

```text
App
├── ToastProvider / ToastState
├── ResumeModal (opened only if static resume.pdf is unavailable or requested)
├── Navbar (activeChapter)
├── ChapterRail (activeChapter)
└── <main>
    ├── HeroSection
    │   ├── ResumePreviewCard
    │   └── StatsStrip
    ├── IdeSection (uses useIdeWorkspace)
    │   ├── IdeSidebar (Activity Bar + Explorer/Git/Extensions)
    │   └── IdeEditorPane (Tabs + Breadcrumb + syntaxHighlighter)
    ├── OsSkillsSection
    │   ├── CpuBusCanvas (uses useInViewPause)
    │   └── ThreadCoreCard × 4
    ├── ProjectsSection
    │   └── ProjectCapabilityCard
    ├── DsaSection (uses useInViewPause for Canvas 2D matrix)
    ├── TimelineSection
    │   ├── MilestoneNode × 5
    │   └── HoverAdvanceButton
    ├── AskAiSection (uses useAiChat + aiMatcher)
    ├── MiniGameSection (uses useSubwayRunner + runnerPhysics)
    └── ContactSection (uses formValidator) + Footer
```

Every section with non-trivial state delegates logic to a dedicated custom hook in `src/hooks/` and pure utilities in `src/utils/`. This guarantees **no component exceeds 150 lines** and allows pure unit testing with Vitest in Phase 4.

---

## 3. State Ownership Map

| State | Owner | Persistence / Scope |
| :--- | :--- | :--- |
| `activeChapter` (`"01"`–`"09"`), scroll `%` | `useLenisScroll` (`App.jsx`) | Ephemeral scroll-driven |
| `toastMessage` | `App.jsx` | Ephemeral (`2.4s` auto-clear) |
| `isResumeModalOpen` | `App.jsx` | Ephemeral UI modal |
| `openTabs`, `activeFile`, `sidebarView`, `searchQuery` | `useIdeWorkspace` | Ephemeral local to IDE |
| `activeThreadFilter` (`"all"` or `"01"`–`"04"`) | `OsSkillsSection` | Ephemeral hover/click filter |
| `activeProjectIdx`, `activeCapabilityTab` | `ProjectsSection` | Ephemeral switcher state |
| `activeChapterIdx`, `hoverProgress` | `TimelineSection` | Ephemeral hover state |
| `messages`, `isStreaming` | `useAiChat` | Ephemeral session history |
| `score`, `warp`, `coins`, `zone`, `bestScore`, `isModal` | `useSubwayRunner` | `bestScore` in `localStorage` |
| `formValues`, `formStatus` | `ContactSection` | Ephemeral validation state |

---

## 4. `src/data/` Schema Contracts

- **`profile.js`**: `{ name, title, availability, location, email, phone, portfolioUrl, resume: { pdfPath, downloadFileName, cgpa, semester, degree, college }, stats: [{ value, label }], socials: [{ label, url, handle }] }`
- **`ideFiles.js`**: `{ files: Record<string, { badge, badgeColor, raw }>, sidebarMeta: { git: [{ label, value }], extensions: [{ label, value }] } }`
- **`skills.js`**: `{ kernelMeta: { name, baseClockGhz, baseCtxPerSec }, threads: [{ id, coreLabel, pid, status, title, description, coreLoad, instruction, skills: [{ name, primary }] }] }`
- **`projects.js`**: `Array<{ id, name, subtitle, stack: string[], summary, githubUrl, liveUrl: string | null, capabilities: Record<'Architecture' | 'Auth & Data' | 'Deployment', { title, bullets: string[] }> }>`
- **`dsa.js`**: `{ badge, metrics: [{ eyebrow, value, description }], profiles: [{ platform, handle, url, focus }] }`
- **`timeline.js`**: `Array<{ id, date, title, organization, description }>`
- **`aiKnowledge.js`**: `{ welcomeMessage, quickPrompts: string[], entries: Array<{ keywords: string[], reply: string }>, fallbackReply: string }`
- **`gameConfig.js`**: `{ durationSeconds, lanes, surfaceZoneRange, subwayZoneRange, storageKey }`

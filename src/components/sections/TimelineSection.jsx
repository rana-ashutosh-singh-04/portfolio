import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TIMELINE_MILESTONES } from '../../data/timeline.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import HoverAdvanceButton from './HoverAdvanceButton.jsx';

/**
 * Section 06 — Hover-Driven Storytelling Timeline (Internships & Certifications).
 * Hovering any milestone node selects it immediately; hovering the advance
 * button fills smoothly (~950ms) and advances exactly one chapter per hover.
 */
export default function TimelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const milestone = TIMELINE_MILESTONES[activeIdx];

  const handleAdvance = () => {
    setActiveIdx((prev) => (prev + 1) % TIMELINE_MILESTONES.length);
  };

  return (
    <SectionContainer id="timeline" chapter="06">
      <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            06 · HOVER CHAPTER TIMELINE
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            Experience &amp;{' '}
            <span className="font-serif font-normal italic text-accent">Credentials</span>.
          </h2>
        </div>
        <p className="max-w-[440px] text-[15px] text-ink-muted">
          Hover over any milestone card—or hover over the Advance trigger below—to smoothly transition through verified credentials.
        </p>
      </div>

      <div className="rounded-[22px] border border-border-strong bg-surface p-6 md:p-7">
        {/* Chapter Nodes */}
        <div
          role="tablist"
          aria-label="Career milestones"
          className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {TIMELINE_MILESTONES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'border-accent bg-accent/15'
                    : 'border-border bg-[#0F0F12] hover:border-accent/60'
                }`}
              >
                <span className="block font-mono text-[10px] text-accent">{item.date}</span>
                <span className="mt-1 block text-xs font-semibold text-ink">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Card */}
        <div className="flex min-h-[195px] flex-col justify-center rounded-2xl border border-border bg-[#0B0B0D] p-6 md:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                CHAPTER 0{activeIdx + 1} · {milestone.date}
              </span>
              <h3 className="mt-2.5 mb-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
                {milestone.title}
              </h3>
              <div className="mb-3 font-mono text-xs text-accent md:text-sm">
                {milestone.organization}
              </div>
              <p className="max-w-[760px] text-sm leading-relaxed text-ink-muted">
                {milestone.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hover Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3.5">
          <HoverAdvanceButton onAdvance={handleAdvance} />
          <span className="font-mono text-xs text-ink-muted">
            CHAPTER 0{activeIdx + 1} OF 0{TIMELINE_MILESTONES.length}
          </span>
        </div>
      </div>
    </SectionContainer>
  );
}

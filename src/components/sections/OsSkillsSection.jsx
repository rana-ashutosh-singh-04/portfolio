import { useEffect, useState } from 'react';
import { KERNEL_META, SKILL_THREADS } from '../../data/skills.js';
import { useInViewPause } from '../../hooks/useInViewPause.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import CpuBusCanvas from './CpuBusCanvas.jsx';
import ThreadCoreCard from './ThreadCoreCard.jsx';

/**
 * Section 03 — Live OS Threading & Core CS Skills Architecture.
 * Features a calm 1.4s telemetry ticker, pause-when-offscreen CPU bus canvas,
 * and 4 hoverable/filterable ThreadCoreCard panels.
 */
export default function OsSkillsSection() {
  const { ref: sectionRef, isInView } = useInViewPause(0.05);
  const [activeFilter, setActiveFilter] = useState('all');
  const [clockGhz, setClockGhz] = useState(KERNEL_META.baseClockGhz.toFixed(2));
  const [ctxPerSec, setCtxPerSec] = useState(KERNEL_META.baseCtxPerSec);
  const [stageIdx, setStageIdx] = useState(0);
  const [loads, setLoads] = useState(() => SKILL_THREADS.map((t) => t.coreLoad));

  useEffect(() => {
    if (!isInView) return undefined;
    const timer = setInterval(() => {
      setClockGhz((KERNEL_META.baseClockGhz + (Math.random() * 0.1 - 0.04)).toFixed(2));
      setCtxPerSec(KERNEL_META.baseCtxPerSec + Math.floor(Math.random() * 60));
      setStageIdx((prev) => (prev + 1) % KERNEL_META.pipelineStages.length);
      setLoads(
        SKILL_THREADS.map((t) =>
          Math.min(98, Math.max(84, t.coreLoad + Math.floor(Math.random() * 3) - 1))
        )
      );
    }, 1400);
    return () => clearInterval(timer);
  }, [isInView]);

  const activeInstruction =
    activeFilter === 'all'
      ? SKILL_THREADS[stageIdx % SKILL_THREADS.length].instruction
      : SKILL_THREADS.find((t) => t.id === activeFilter)?.instruction || SKILL_THREADS[0].instruction;

  return (
    <SectionContainer id="os-skills" chapter="03">
      <div ref={sectionRef} onMouseLeave={() => setActiveFilter('all')}>
        <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              03 · LAYER 9 LIVE CPU KERNEL
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Inside the{' '}
              <span className="font-serif font-normal italic text-accent">Live CPU</span>{' '}
              &amp; Thread Scheduler.
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] text-ink-muted">
            Watch calm instruction packets flow across silicon bus traces into four concurrent execution cores. Hover or filter any thread to focus its trace.
          </p>
        </div>

        {/* CPU Visualizer Shell */}
        <div className="mb-6 overflow-hidden rounded-[18px] border border-border-strong bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#111114] px-4 py-3.5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-muted">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent-green" aria-hidden="true" />
              <span>KERNEL: {KERNEL_META.name}</span>
              <span>·</span>
              <span>
                CLOCK: <strong className="text-ink">{clockGhz}</strong> GHz
              </span>
              <span>·</span>
              <span>
                CTX/SEC: <strong className="text-ink">{ctxPerSec.toLocaleString()}</strong>
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter CPU cores">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                  activeFilter === 'all'
                    ? 'border-accent bg-accent/15 text-ink'
                    : 'border-border bg-[#0B0B0D] text-ink-muted hover:border-accent'
                }`}
              >
                All Cores
              </button>
              {SKILL_THREADS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveFilter(t.id)}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    activeFilter === t.id
                      ? 'border-accent bg-accent/15 text-ink'
                      : 'border-border bg-[#0B0B0D] text-ink-muted hover:border-accent'
                  }`}
                >
                  {t.coreLabel}
                </button>
              ))}
            </div>
          </div>

          <CpuBusCanvas
            activeFilter={activeFilter}
            isInView={isInView}
            activeStageIdx={stageIdx}
            liveInstruction={activeInstruction}
          />
        </div>

        {/* 4 Thread Core Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_THREADS.map((thread, idx) => (
            <ThreadCoreCard
              key={thread.id}
              thread={thread}
              loadPercent={loads[idx]}
              isDimmed={activeFilter !== 'all' && activeFilter !== thread.id}
              onHover={() => setActiveFilter(thread.id)}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

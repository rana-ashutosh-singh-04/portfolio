import { useRef } from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { DSA_DATA } from '../../data/dsa.js';
import { useInViewPause } from '../../hooks/useInViewPause.js';
import NumberUniverseCanvas from './NumberUniverseCanvas.jsx';

/**
 * Section 05 — Digital & Number Universe (DSA & Competitive Programming).
 * Combines a cursor-reactive Canvas 2D glyph background with crisp metric
 * cards and direct links to LeetCode, CodeChef, and GitHub.
 */
export default function DsaSection() {
  const { ref: sectionRef, isInView } = useInViewPause(0.05);
  const mouseRef = useRef({ x: -999, y: -999 });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -999, y: -999 };
  };

  return (
    <section
      id="dsa"
      data-section="05"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-border bg-[#08080A] py-20 md:py-28"
    >
      <NumberUniverseCanvas
        isInView={isInView}
        mouseRef={mouseRef}
        containerRef={sectionRef}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[1180px] px-6"
      >
        <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              05 · DIGITAL NUMBER UNIVERSE
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Algorithmic{' '}
              <span className="font-serif font-normal italic text-accent">Precision</span>{' '}
              &amp; Competitive Code.
            </h2>
          </div>

          <span className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-accent/50 bg-accent/15 px-3.5 py-2 font-mono text-xs text-ink">
            <Zap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {DSA_DATA.badge}
          </span>
        </div>

        {/* Metrics */}
        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DSA_DATA.metrics.map((metric) => (
            <div
              key={metric.eyebrow}
              className="rounded-[18px] border border-border-strong bg-[#0E0E11]/90 p-7 backdrop-blur-sm"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {metric.eyebrow}
              </span>
              <div className="my-2 font-display text-[clamp(3rem,6vw,4.5rem)] font-bold leading-none text-ink">
                {metric.value}
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">{metric.description}</p>
            </div>
          ))}
        </div>

        {/* Profiles */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DSA_DATA.profiles.map((profile, idx) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border bg-surface/90 p-5 transition-all duration-200 ease-editorial hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-accent">
                <span>PLATFORM · 0{idx + 1}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="font-display text-xl font-bold">{profile.platform}</h3>
              <p className="mt-1 mb-2 font-mono text-xs text-accent">{profile.handle}</p>
              <span className="text-xs leading-relaxed text-ink-muted">{profile.focus}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

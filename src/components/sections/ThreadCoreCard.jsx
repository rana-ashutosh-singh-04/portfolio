/**
 * Notched-corner OS thread card displaying active core metadata,
 * categorized skill chips, and a smooth live core load indicator.
 *
 * @param {object} props
 * @param {object} props.thread - Entry from SKILL_THREADS
 * @param {boolean} props.isDimmed - True when another core is isolated
 * @param {number} props.loadPercent - Live simulated load percentage
 * @param {() => void} props.onHover
 */
export default function ThreadCoreCard({ thread, isDimmed, loadPercent, onHover }) {
  return (
    <article
      onMouseEnter={onHover}
      className={`relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-accent ${
        isDimmed ? 'opacity-30 saturate-50' : 'opacity-100'
      }`}
    >
      {/* Layer 9 notched corner bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-3.5 w-3.5 rounded-tl border-l-2 border-t-2 border-accent"
      />

      <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px]">
        <span className="text-ink-muted">
          {thread.coreLabel} · THREAD {thread.id} · PID {thread.pid}
        </span>
        <span className="text-accent-green">● {thread.status}</span>
      </div>

      <h3 className="font-display text-[22px] font-bold tracking-tight">{thread.title}</h3>
      <p className="mt-1.5 mb-4 text-sm text-ink-muted">{thread.description}</p>

      <div className="mb-5 flex flex-wrap gap-2">
        {thread.skills.map((skill) => (
          <span
            key={skill.name}
            className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
              skill.primary
                ? 'border-accent/55 bg-accent/15 text-ink'
                : 'border-border bg-[#0F0F12] text-ink-muted'
            }`}
          >
            {skill.name}
          </span>
        ))}
      </div>

      <div>
        <div className="mb-1.5 flex justify-between font-mono text-[10px] text-ink-dim">
          <span>LIVE CORE LOAD</span>
          <span>{loadPercent}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[#0E0E11]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-[#FF9B66] transition-[width] duration-500 ease-editorial"
            style={{ width: `${loadPercent}%` }}
          />
        </div>
      </div>
    </article>
  );
}

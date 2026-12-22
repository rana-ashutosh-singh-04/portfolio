import { AnimatePresence, motion } from 'framer-motion';

/**
 * Google Flow-inspired dark glass capability switcher card with layered
 * peeking depth behind the active preview panel.
 *
 * @param {object} props
 * @param {object} props.project - Active entry from PROJECTS
 * @param {string} props.activeTab - Active capability tab key
 * @param {(tab: string) => void} props.onSelectTab
 */
export default function ProjectCapabilityCard({ project, activeTab, onSelectTab }) {
  const tabs = Object.keys(project.capabilities);
  const activeCap = project.capabilities[activeTab] || project.capabilities[tabs[0]];

  return (
    <div className="relative h-full min-h-[390px]">
      {/* Layered peeking depth card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10px] inset-y-3.5 left-4 rounded-[22px] border border-border bg-accent/[0.06]"
      />

      <div className="relative flex h-full flex-col justify-between gap-4 rounded-[22px] border border-border-strong bg-gradient-to-br from-[#16161B] to-[#0E0E11] p-6">
        {/* Capability Switcher Tabs */}
        <div
          role="tablist"
          aria-label={`${project.name} capability views`}
          className="flex flex-wrap gap-2 border-b border-border pb-3"
        >
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-accent bg-accent/15 text-ink'
                    : 'border-border text-ink-muted hover:border-border-strong hover:text-ink'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Animated Capability Viewport */}
        <div className="flex-1 rounded-[14px] border border-border bg-[#0A0A0C] p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${activeTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {project.subtitle}
              </span>
              <h4 className="mt-2 font-display text-lg font-bold text-ink">
                {activeCap.title}
              </h4>
              <ul className="mt-3 grid gap-2.5 pl-4 text-sm text-ink-muted list-disc">
                {activeCap.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-dim">
          <span>STATUS: VERIFIED BUILD</span>
          <span>STACK: {project.stack.join(' · ')}</span>
        </div>
      </div>
    </div>
  );
}

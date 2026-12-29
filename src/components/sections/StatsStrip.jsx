import { PROFILE } from '../../data/profile.js';

/**
 * Four-column quick metrics strip rendered at the base of the Hero section.
 * Responsive layout collapses to a single stacked column on small screens.
 */
export default function StatsStrip() {
  return (
    <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface sm:grid-cols-2 lg:grid-cols-4">
      {PROFILE.stats.map((stat, idx) => (
        <div
          key={stat.label}
          className={`px-6 py-5 border-border ${
            idx < PROFILE.stats.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
          }`}
        >
          <span className="block font-display text-3xl font-bold text-ink">
            {stat.value}
          </span>
          <span className="text-[13px] text-ink-muted">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

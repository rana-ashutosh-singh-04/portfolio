/**
 * Root application shell (Phase 2 scaffold).
 * Section components will be mounted incrementally in Phase 3.
 */
export default function App() {
  return (
    <main className="min-h-screen bg-bg text-ink flex items-center justify-center p-6">
      <div className="max-w-xl border border-border bg-surface rounded-2xl p-8 text-center">
        <span className="font-mono text-xs tracking-widest uppercase text-accent">
          Phase 2 Scaffold Ready
        </span>
        <h1 className="font-display text-3xl font-bold mt-2">
          Rana Ashutosh Singh — Portfolio Architecture
        </h1>
        <p className="text-ink-muted text-sm mt-3">
          Design tokens, SDLC docs, and src/data modules initialized. Ready for Phase 3 feature branches.
        </p>
      </div>
    </main>
  );
}

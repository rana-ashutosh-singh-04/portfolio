import { useRef, useState } from 'react';
import { GAME_CONFIG } from '../../data/gameConfig.js';
import { PROFILE } from '../../data/profile.js';
import { useSubwayRunner } from '../../hooks/useSubwayRunner.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import Button from '../ui/Button.jsx';

/**
 * Section 08 — Subway Code Runner Mini-Game.
 * Animated character model, Jump/Slide controls, Surface -> Underground Subway
 * tunnel transition, Theater Modal toggle, and quick-contact reward unlock.
 *
 * @param {{ onShowToast: (msg: string) => void }} props
 */
export default function MiniGameSection({ onShowToast }) {
  const runner = useSubwayRunner();
  const [isModal, setIsModal] = useState(false);
  const swipeStartY = useRef(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onShowToast(`Copied ${PROFILE.email}`);
    } catch {
      onShowToast('Unable to copy email');
    }
  };

  return (
    <SectionContainer id="game" chapter="08">
      <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            08 · PLAYFUL SCROLL SPACE
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            Subway{' '}
            <span className="font-serif font-normal italic text-accent">Code Runner</span>.
          </h2>
        </div>
        <p className="max-w-[460px] text-[15px] text-ink-muted">
          Steer across 3 lanes, <strong>Jump</strong> (↑ / Space) over hurdles, and <strong>Slide</strong> (↓ / S) under overhead beams as the track enters the underground subway tunnel.
        </p>
      </div>

      <div
        className={`rounded-[20px] border bg-surface p-5 ${
          isModal
            ? 'fixed inset-5 z-50 flex flex-col justify-center border-accent shadow-[0_30px_100px_rgba(0,0,0,0.9)]'
            : 'border-border-strong'
        }`}
      >
        {/* HUD */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-5">
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">SCORE</span>
              <strong className="font-display text-xl">{runner.score}</strong>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">WARP</span>
              <strong className="font-display text-xl">{runner.warp.toFixed(1)}x</strong>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">COINS</span>
              <strong className="font-display text-xl">{runner.coins}</strong>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">ZONE</span>
              <strong
                className={`font-display text-xl ${
                  runner.zone === 'SUBWAY' ? 'text-accent-green' : 'text-accent'
                }`}
              >
                {runner.zone}
              </strong>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">TIME</span>
              <strong className="font-display text-xl">{runner.timeLeft}s</strong>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-ink-dim">BEST</span>
              <strong className="font-display text-xl">{runner.bestScore}</strong>
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setIsModal((v) => !v)}>
              {isModal ? 'Exit Modal ✕' : 'Modal View ⤢'}
            </Button>
            <Button size="sm" onClick={runner.startGame}>
              Start 30s Run
            </Button>
          </div>
        </div>

        {/* Canvas Stage */}
        <div className="relative overflow-hidden rounded-[14px] border border-border bg-[#09090B]">
          <canvas
            ref={runner.canvasRef}
            width={GAME_CONFIG.canvasWidth}
            height={GAME_CONFIG.canvasHeight}
            onMouseMove={(e) => runner.steerFromPointer(e.clientX)}
            onPointerDown={(e) => {
              swipeStartY.current = e.clientY;
              runner.steerFromPointer(e.clientX);
            }}
            onPointerUp={(e) => {
              if (swipeStartY.current !== null) {
                const dy = e.clientY - swipeStartY.current;
                if (dy < -24) runner.triggerJump();
                else if (dy > 24) runner.triggerSlide();
                swipeStartY.current = null;
              }
            }}
            className="block h-auto w-full cursor-pointer touch-none"
          />

          {runner.status !== 'playing' && (
            <div className="absolute inset-0 grid place-items-center bg-bg/85 p-5 text-center backdrop-blur-sm">
              <div className="max-w-lg">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  SUBWAY &amp; TEMPLE STYLE · 60FPS MODEL RUNNER
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {runner.status === 'finished'
                    ? `Run Complete — Score: ${runner.score}`
                    : 'Dash Through Surface & Underground Subway!'}
                </h3>
                <p className="mt-2 mb-4 text-sm text-ink-muted">
                  {runner.status === 'finished'
                    ? `You collected ${runner.coins} coins & gems! Quick-access contact & resume perks are unlocked below.`
                    : 'Steer left/right, press ↑/Space to Jump over hurdles, and ↓/S to Slide under overhead beams.'}
                </p>
                <Button onClick={runner.startGame}>
                  {runner.status === 'finished' ? 'Play Again →' : 'Start Runner →'}
                </Button>
                {runner.status === 'finished' && (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-accent-green">
                    <span>Unlocked:</span>
                    <Button size="xs" variant="outline" onClick={handleCopyEmail}>
                      Copy {PROFILE.email}
                    </Button>
                    <Button
                      size="xs"
                      variant="outline"
                      href={PROFILE.resume.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Resume PDF
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Tactile Controls */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Button size="xs" variant="outline" onClick={() => runner.moveLane(-1)}>← Left</Button>
            <Button size="xs" onClick={runner.triggerJump}>Jump ↑</Button>
            <Button size="xs" onClick={runner.triggerSlide}>Slide ↓</Button>
            <Button size="xs" variant="outline" onClick={() => runner.moveLane(1)}>Right →</Button>
          </div>
          <span className="font-mono text-[11px] text-ink-muted">
            Keys: ← → Move · ↑/Space Jump · ↓/S Slide (or swipe)
          </span>
        </div>
      </div>
    </SectionContainer>
  );
}

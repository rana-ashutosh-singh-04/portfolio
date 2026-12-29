import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const FILL_STEP = 3.2;
const FILL_INTERVAL_MS = 30;

/**
 * Single-step hover-to-advance pill button.
 * Hovering fills the burnt-orange progress bar over ~950ms, triggers
 * `onAdvance()` once, and stops cleanly until the cursor leaves and re-enters.
 * Clicking/tapping advances immediately for touchscreens & keyboard users.
 *
 * @param {{ onAdvance: () => void }} props
 */
export default function HoverAdvanceButton({ onAdvance }) {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setProgress(0);
  };

  const startHover = () => {
    stopTimer();
    let current = 0;
    timerRef.current = setInterval(() => {
      current += FILL_STEP;
      if (current >= 100) {
        stopTimer();
        onAdvance();
      } else {
        setProgress(current);
      }
    }, FILL_INTERVAL_MS);
  };

  const handleClick = () => {
    stopTimer();
    onAdvance();
  };

  useEffect(() => () => stopTimer(), []);

  return (
    <button
      type="button"
      onMouseEnter={startHover}
      onMouseLeave={stopTimer}
      onClick={handleClick}
      className="relative overflow-hidden rounded-full border border-accent bg-[#0F0F12] px-6 py-3 text-sm font-semibold text-ink select-none"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-accent transition-[width] duration-[30ms] ease-linear"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>Hover to Advance Chapter</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}

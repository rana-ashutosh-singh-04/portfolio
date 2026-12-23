import { useEffect, useRef } from 'react';
import { DSA_DATA } from '../../data/dsa.js';

/**
 * Cursor-reactive HTML5 Canvas 2D background rendering a subtle matrix of
 * binary and algorithmic glyphs that highlights near the visitor's pointer.
 * Automatically pauses when `isInView` is false.
 *
 * @param {object} props
 * @param {boolean} props.isInView
 * @param {import('react').RefObject<{ x: number, y: number }>} props.mouseRef
 * @param {import('react').RefObject<HTMLElement>} props.containerRef
 */
export default function NumberUniverseCanvas({ isInView, mouseRef, containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isInView) return undefined;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;
    const ctx = canvas.getContext('2d');

    let nodes = [];
    let rafId = null;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
      nodes = [];
      const cols = Math.floor(rect.width / 56);
      const rows = Math.floor(rect.height / 52);
      const glyphs = DSA_DATA.glyphs;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          nodes.push({
            x: c * 56 + 28,
            y: r * 52 + 26,
            char: glyphs[(r * cols + c) % glyphs.length],
            phase: (r * 0.7 + c * 0.4) % (Math.PI * 2)
          });
        }
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const dist = Math.hypot(n.x - mx, n.y - my);
        if (dist < 140) {
          ctx.fillStyle = `rgba(255, 107, 44, ${0.85 - (dist / 140) * 0.5})`;
        } else {
          const wave = Math.sin(time * 0.0015 + n.phase) * 0.5 + 0.5;
          ctx.fillStyle = `rgba(154, 154, 166, ${0.08 + wave * 0.1})`;
        }
        ctx.fillText(n.char, n.x, n.y);
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, [isInView, mouseRef, containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}

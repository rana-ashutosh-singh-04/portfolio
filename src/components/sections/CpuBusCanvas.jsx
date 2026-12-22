import { useEffect, useRef } from 'react';
import { KERNEL_META, SKILL_THREADS } from '../../data/skills.js';

const CANVAS_W = 1120;
const CANVAS_H = 210;

const PACKETS = Array.from({ length: 10 }, (_, idx) => ({
  coreIdx: idx % SKILL_THREADS.length,
  t: (idx * 0.27) % 1,
  speed: 0.0018 + (idx % 3) * 0.0005
}));

/**
 * Calm, 60fps HTML5 Canvas 2D visualizer simulating silicon bus traces
 * feeding instructions from the RANA-CPU ALU scheduler into 4 active cores.
 *
 * @param {object} props
 * @param {string} props.activeFilter - 'all' or thread id ('01'..'04')
 * @param {boolean} props.isInView - Pauses RAF loop when off-screen
 * @param {number} props.activeStageIdx - Current highlighted pipeline stage index
 * @param {string} props.liveInstruction - Currently displayed instruction label
 */
export default function CpuBusCanvas({
  activeFilter,
  isInView,
  activeStageIdx,
  liveInstruction
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isInView) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = null;

    const coreYPositions = [36, 82, 128, 174];
    const dieX = 56;
    const dieY = 38;
    const dieW = 210;
    const dieH = 134;
    const coreX = 850;

    const draw = (now) => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle silicon grid
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_W; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }

      // Scheduler die
      ctx.fillStyle = '#131317';
      ctx.strokeStyle = 'rgba(255, 107, 44, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(dieX, dieY, dieW, dieH, 12);
      ctx.fill();
      ctx.stroke();

      // Gentle ALU pulse
      const pulseR = 16 + Math.sin(now * 0.0022) * 3.5;
      ctx.fillStyle = 'rgba(255, 107, 44, 0.18)';
      ctx.beginPath();
      ctx.arc(dieX + 46, dieY + 67, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FF6B2C';
      ctx.beginPath();
      ctx.arc(dieX + 46, dieY + 67, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F5F5F7';
      ctx.font = 'bold 13px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('RANA-CPU ALU', dieX + 76, dieY + 56);
      ctx.fillStyle = '#9A9AA6';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText('4-THREAD SCHEDULER', dieX + 76, dieY + 76);
      ctx.fillStyle = '#38D399';
      ctx.fillText('● SMOOTH KERNEL', dieX + 76, dieY + 96);

      // Bus traces + core boxes
      SKILL_THREADS.forEach((core, idx) => {
        const isActive = activeFilter === 'all' || activeFilter === core.id;
        const startX = dieX + dieW;
        const startY = dieY + 32 + idx * 24;
        const midX = 480 + idx * 35;
        const cy = coreYPositions[idx];

        ctx.strokeStyle = isActive ? 'rgba(255, 107, 44, 0.42)' : 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = isActive ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(midX, startY);
        ctx.lineTo(midX + 40, cy);
        ctx.lineTo(coreX, cy);
        ctx.stroke();

        ctx.fillStyle = isActive ? '#17171D' : '#101013';
        ctx.strokeStyle = isActive ? '#FF6B2C' : '#232329';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(coreX, cy - 16, 224, 32, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isActive ? '#F5F5F7' : '#6C6C78';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(`${core.coreLabel} · ${core.shortTag}`, coreX + 12, cy + 4);
      });

      // Calm data packets
      PACKETS.forEach((p) => {
        const core = SKILL_THREADS[p.coreIdx];
        const isActive = activeFilter === 'all' || activeFilter === core.id;
        p.t += isActive ? p.speed * 1.15 : p.speed * 0.6;
        if (p.t > 1) p.t = 0;

        const startX = dieX + dieW;
        const startY = dieY + 32 + p.coreIdx * 24;
        const midX = 480 + p.coreIdx * 35;
        const cy = coreYPositions[p.coreIdx];

        let px;
        let py;
        if (p.t < 0.42) {
          const k = p.t / 0.42;
          px = startX + (midX - startX) * k;
          py = startY;
        } else if (p.t < 0.54) {
          const k = (p.t - 0.42) / 0.12;
          px = midX + 40 * k;
          py = startY + (cy - startY) * k;
        } else {
          const k = (p.t - 0.54) / 0.46;
          px = midX + 40 + (coreX - (midX + 40)) * k;
          py = cy;
        }

        ctx.fillStyle = isActive
          ? p.coreIdx % 2 === 0
            ? '#FF6B2C'
            : '#38D399'
          : 'rgba(154,154,166,0.3)';
        ctx.beginPath();
        ctx.arc(px, py, isActive ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [activeFilter, isInView]);

  return (
    <div className="bg-[#09090B]">
      <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} className="block h-auto w-full" />
      <div className="flex flex-wrap items-center gap-2.5 border-t border-border bg-[#0F0F12] px-4 py-2.5 font-mono text-[11px] text-ink-dim">
        <span>PIPELINE:</span>
        {KERNEL_META.pipelineStages.map((stage, idx) => (
          <span key={stage} className="inline-flex items-center gap-2.5">
            <span
              className={`rounded-md border px-2 py-0.5 transition-colors duration-200 ${
                idx === activeStageIdx
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-border'
              }`}
            >
              {stage}
            </span>
            {idx < KERNEL_META.pipelineStages.length - 1 && <span>→</span>}
          </span>
        ))}
        <span className="ml-auto text-accent-green">EXEC: {liveInstruction}</span>
      </div>
    </div>
  );
}

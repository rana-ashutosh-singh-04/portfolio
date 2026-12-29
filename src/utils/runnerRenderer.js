import { projectTrack } from './runnerPhysics.js';

/**
 * Pre-renders the static surface or underground subway track backdrop once
 * onto an offscreen canvas so every frame blits with a single drawImage() call.
 */
export function buildTrackBgCache(width, height, isUnderground) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  const hy = height * 0.27;

  if (isUnderground) {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#07090F');
    grad.addColorStop(0.35, '#101420');
    grad.addColorStop(1, '#08090D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    [0.18, 0.42, 0.72].forEach((r) => {
      ctx.strokeStyle = 'rgba(56, 211, 153, 0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(width / 2, hy + 30, 90 + r * 360, Math.PI, 0);
      ctx.stroke();
    });
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, hy);
    sky.addColorStop(0, '#070709');
    sky.addColorStop(1, '#1B110E');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, hy);

    for (let i = 0; i < 30; i += 1) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,155,102,0.75)' : 'rgba(245,245,247,0.65)';
      ctx.fillRect((i * 73) % width, (i * 29) % (hy - 8), 2, 2);
    }

    const sun = ctx.createRadialGradient(width / 2, hy, 8, width / 2, hy, 125);
    sun.addColorStop(0, 'rgba(255, 107, 44, 0.55)');
    sun.addColorStop(1, 'rgba(255, 107, 44, 0)');
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(width / 2, hy, 125, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#0B0B0E';
    ctx.fillRect(0, hy, width, height - hy);
  }

  const near = projectTrack(0, 1, width, height);
  const far = projectTrack(0, 0.02, width, height);
  ctx.fillStyle = isUnderground ? '#111520' : '#121218';
  ctx.beginPath();
  ctx.moveTo(far.x - far.halfTrack, far.y);
  ctx.lineTo(far.x + far.halfTrack, far.y);
  ctx.lineTo(near.x + near.halfTrack, near.y);
  ctx.lineTo(near.x - near.halfTrack, near.y);
  ctx.closePath();
  ctx.fill();

  [-1, -0.32, 0.32, 1].forEach((mul, idx) => {
    const outer = idx === 0 || idx === 3;
    ctx.strokeStyle = outer ? (isUnderground ? '#38D399' : '#FF6B2C') : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = outer ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo(far.x + far.halfTrack * mul, far.y);
    ctx.lineTo(near.x + near.halfTrack * mul, near.y);
    ctx.stroke();
  });

  ctx.strokeStyle = isUnderground ? 'rgba(56,211,153,0.55)' : 'rgba(255,107,44,0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, hy);
  ctx.lineTo(width, hy);
  ctx.stroke();
  return c;
}

/** Pre-renders an emoji collectible sprite onto a small offscreen canvas. */
export function createSpriteCache(emoji, glowColor) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = glowColor;
  ctx.beginPath();
  ctx.arc(32, 32, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '34px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 32, 34);
  return c;
}

/** Draws the animated running character model with jump, slide, and stride poses. */
export function drawRunnerModel(ctx, x, groundY, jumpY, isSliding, phase, bank) {
  const shadowScale = Math.max(0.45, 1 - jumpY / 140);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath();
  ctx.ellipse(x | 0, groundY | 0, (22 * shadowScale) | 0, (7 * shadowScale) | 0, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, groundY - jumpY);
  ctx.rotate(bank);

  if (isSliding) {
    ctx.fillStyle = '#FF6B2C';
    ctx.beginPath();
    ctx.roundRect(-22, -20, 44, 15, 7);
    ctx.fill();
    ctx.fillStyle = '#F5F5F7';
    ctx.beginPath();
    ctx.arc(-8, -22, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38D399';
    ctx.fillRect(-14, -25, 12, 4);
    ctx.fillStyle = '#FFBE3C';
    ctx.fillRect(-26, -6, 12, 3);
    ctx.fillRect(14, -6, 12, 3);
    ctx.restore();
    return;
  }

  const swing = jumpY > 4 ? 0.65 : Math.sin(phase);
  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -22);
  ctx.lineTo(-9, -6 + swing * 4);
  ctx.moveTo(7, -22);
  ctx.lineTo(9, -6 - swing * 4);
  ctx.stroke();

  ctx.fillStyle = '#FF6B2C';
  ctx.fillRect(-13, -7 + swing * 4, 9, 5);
  ctx.fillRect(5, -7 - swing * 4, 9, 5);

  ctx.strokeStyle = '#FF8D57';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-14, -44);
  ctx.lineTo(-20, -28 - swing * 6);
  ctx.moveTo(14, -44);
  ctx.lineTo(20, -28 + swing * 6);
  ctx.stroke();

  ctx.fillStyle = '#FF6B2C';
  ctx.beginPath();
  ctx.roundRect(-14, -48, 28, 28, 8);
  ctx.fill();
  ctx.fillStyle = '#141417';
  ctx.beginPath();
  ctx.roundRect(-8, -44, 16, 18, 4);
  ctx.fill();
  ctx.fillStyle = '#38D399';
  ctx.fillRect(-4, -39, 8, 8);

  ctx.fillStyle = '#F5F5F7';
  ctx.beginPath();
  ctx.arc(0, -59, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FF6B2C';
  ctx.fillRect(-10, -64, 20, 5);
  ctx.restore();
}

/** Draws hurdle, overhead slide beam, or solid subway car obstacles. */
export function drawObstacle(ctx, kind, pos) {
  if (kind === 'hurdle') {
    const bw = (62 * pos.scale) | 0;
    const bh = (24 * pos.scale) | 0;
    ctx.fillStyle = 'rgba(255,107,44,0.28)';
    ctx.strokeStyle = '#FF6B2C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect((pos.x - bw / 2) | 0, (pos.y - bh) | 0, bw, bh, 5);
    ctx.fill();
    ctx.stroke();
    if (pos.scale > 0.55) {
      ctx.fillStyle = '#F5F5F7';
      ctx.font = `bold ${Math.round(9 * pos.scale)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('JUMP ↑', pos.x | 0, (pos.y - bh / 2 + 3) | 0);
    }
    return;
  }

  if (kind === 'beam') {
    const bw = (68 * pos.scale) | 0;
    const bh = (22 * pos.scale) | 0;
    const bottom = (pos.y - 30 * pos.scale) | 0;
    ctx.strokeStyle = '#38D399';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo((pos.x - bw / 2 + 4) | 0, pos.y | 0);
    ctx.lineTo((pos.x - bw / 2 + 4) | 0, bottom);
    ctx.moveTo((pos.x + bw / 2 - 4) | 0, pos.y | 0);
    ctx.lineTo((pos.x + bw / 2 - 4) | 0, bottom);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,77,90,0.35)';
    ctx.strokeStyle = '#FF4D5A';
    ctx.beginPath();
    ctx.roundRect((pos.x - bw / 2) | 0, bottom - bh, bw, bh, 5);
    ctx.fill();
    ctx.stroke();
    if (pos.scale > 0.55) {
      ctx.fillStyle = '#F5F5F7';
      ctx.font = `bold ${Math.round(9 * pos.scale)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('SLIDE ↓', pos.x | 0, (bottom - bh / 2 + 3) | 0);
    }
    return;
  }

  const bw = (66 * pos.scale) | 0;
  const bh = (56 * pos.scale) | 0;
  ctx.fillStyle = 'rgba(35,35,48,0.94)';
  ctx.strokeStyle = '#FF4D5A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect((pos.x - bw / 2) | 0, (pos.y - bh) | 0, bw, bh, 7);
  ctx.fill();
  ctx.stroke();
  if (pos.scale > 0.55) {
    ctx.fillStyle = '#FF4D5A';
    ctx.font = `bold ${Math.round(10 * pos.scale)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('SUBWAY', pos.x | 0, (pos.y - bh / 2 + 3) | 0);
  }
}

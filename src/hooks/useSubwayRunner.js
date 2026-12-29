import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_CONFIG } from '../data/gameConfig.js';
import { isUndergroundZone, projectTrack, resolveCollision } from '../utils/runnerPhysics.js';
import {
  buildTrackBgCache,
  createSpriteCache,
  drawObstacle,
  drawRunnerModel
} from '../utils/runnerRenderer.js';

/**
 * Encapsulates the 60fps delta-time Subway Code Runner simulation loop,
 * offscreen canvas caching, keyboard/pointer/touch inputs, and high score persistence.
 */
export function useSubwayRunner() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'finished'
  const [score, setScore] = useState(0);
  const [warp, setWarp] = useState(1.0);
  const [coins, setCoins] = useState(0);
  const [zone, setZone] = useState('SURFACE');
  const [timeLeft, setTimeLeft] = useState(GAME_CONFIG.durationSeconds);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(GAME_CONFIG.storageKey) || 0);
    } catch {
      return 0;
    }
  });

  const simRef = useRef({
    running: false,
    score: 0,
    warp: 1.0,
    coins: 0,
    timeLeft: GAME_CONFIG.durationSeconds,
    targetLane: 0,
    currentLane: 0,
    jumpOffset: 0,
    jumpVel: 0,
    slideTimer: 0,
    stridePhase: 0,
    gridOffset: 0,
    hitFlash: 0,
    lastSpawn: 0,
    lastFrame: 0,
    entities: [],
    sparks: [],
    popups: []
  });

  const rafRef = useRef(null);
  const timerRef = useRef(null);

  const stopLoops = useCallback(() => {
    simRef.current.running = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const triggerJump = useCallback(() => {
    const s = simRef.current;
    if (!s.running) return;
    if (s.jumpOffset <= 2) {
      s.jumpVel = GAME_CONFIG.jumpVelocity;
      s.slideTimer = 0;
    }
  }, []);

  const triggerSlide = useCallback(() => {
    const s = simRef.current;
    if (!s.running) return;
    s.slideTimer = GAME_CONFIG.slideDurationSec;
    if (s.jumpOffset > 0) s.jumpVel = Math.min(s.jumpVel, -340);
  }, []);

  const moveLane = useCallback((dir) => {
    const s = simRef.current;
    if (!s.running) return;
    s.targetLane = Math.max(-1, Math.min(1, s.targetLane + dir));
  }, []);

  const steerFromPointer = useCallback((clientX) => {
    const s = simRef.current;
    const canvas = canvasRef.current;
    if (!s.running || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const rel = (clientX - rect.left) / rect.width;
    s.targetLane = rel < 0.36 ? -1 : rel > 0.64 ? 1 : 0;
  }, []);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = GAME_CONFIG.canvasWidth;
    const H = GAME_CONFIG.canvasHeight;

    const surfaceBg = buildTrackBgCache(W, H, false);
    const subwayBg = buildTrackBgCache(W, H, true);
    const sprites = {
      coin: createSpriteCache('🪙', 'rgba(255,190,60,0.25)'),
      gem: createSpriteCache('💎', 'rgba(56,211,153,0.26)')
    };

    stopLoops();
    const s = simRef.current;
    Object.assign(s, {
      running: true,
      score: 0,
      warp: 1.0,
      coins: 0,
      timeLeft: GAME_CONFIG.durationSeconds,
      targetLane: 0,
      currentLane: 0,
      jumpOffset: 0,
      jumpVel: 0,
      slideTimer: 0,
      stridePhase: 0,
      hitFlash: 0,
      lastSpawn: 0,
      lastFrame: performance.now(),
      entities: [],
      sparks: [],
      popups: []
    });

    setScore(0);
    setWarp(1.0);
    setCoins(0);
    setZone('SURFACE');
    setTimeLeft(GAME_CONFIG.durationSeconds);
    setStatus('playing');

    const finishRun = () => {
      stopLoops();
      setBestScore((prev) => {
        const next = Math.max(prev, s.score);
        try {
          localStorage.setItem(GAME_CONFIG.storageKey, String(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
      setStatus('finished');
    };

    timerRef.current = setInterval(() => {
      s.timeLeft -= 1;
      setTimeLeft(s.timeLeft);
      setZone(isUndergroundZone(s.timeLeft) ? 'SUBWAY' : 'SURFACE');
      if (s.timeLeft <= 0) finishRun();
    }, 1000);

    const frame = (now) => {
      if (!s.running) return;
      const dt = Math.min(0.05, (now - s.lastFrame) / 1000 || 0.016);
      s.lastFrame = now;
      const underground = isUndergroundZone(s.timeLeft);

      ctx.drawImage(underground ? subwayBg : surfaceBg, 0, 0);
      if (s.hitFlash > 0) {
        ctx.fillStyle = `rgba(255,77,90,${s.hitFlash * 0.22})`;
        ctx.fillRect(0, 0, W, H);
        s.hitFlash = Math.max(0, s.hitFlash - dt * 3.5);
      }

      const speed = 0.58 + (s.warp - 1) * 0.18;
      s.gridOffset = (s.gridOffset + speed * dt * 1.45) % 0.14;
      for (let z = s.gridOffset; z < 1; z += 0.14) {
        if (z < 0.04) continue;
        const p = projectTrack(0, z, W, H);
        ctx.strokeStyle = underground ? 'rgba(56,211,153,0.25)' : 'rgba(255,107,44,0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x - p.halfTrack, p.y);
        ctx.lineTo(p.x + p.halfTrack, p.y);
        ctx.stroke();
        if (underground) {
          ctx.strokeStyle = 'rgba(56,211,153,0.18)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.halfTrack * 1.05, Math.PI, 0);
          ctx.stroke();
        }
      }

      if (now - s.lastSpawn > Math.max(540, 860 - (s.warp - 1) * 140)) {
        s.lastSpawn = now;
        const goodLane = GAME_CONFIG.lanes[Math.floor(Math.random() * 3)];
        s.entities.push({
          lane: goodLane,
          z: 0.04,
          kind: Math.random() < 0.26 ? 'gem' : 'coin',
          yLift: Math.random() < 0.35 ? 42 : 0
        });
        if (Math.random() < 0.8) {
          const rest = GAME_CONFIG.lanes.filter((l) => l !== goodLane);
          const obsKinds = ['hurdle', 'beam', 'train'];
          s.entities.push({
            lane: rest[Math.floor(Math.random() * rest.length)],
            z: 0.04,
            kind: obsKinds[Math.floor(Math.random() * obsKinds.length)],
            yLift: 0
          });
        }
      }

      if (s.jumpOffset > 0 || s.jumpVel !== 0) {
        s.jumpOffset += s.jumpVel * dt;
        s.jumpVel -= GAME_CONFIG.gravity * dt;
        if (s.jumpOffset <= 0) {
          s.jumpOffset = 0;
          s.jumpVel = 0;
        }
      }
      if (s.slideTimer > 0) s.slideTimer = Math.max(0, s.slideTimer - dt);
      s.stridePhase += dt * (13 + (s.warp - 1) * 4);
      s.currentLane += (s.targetLane - s.currentLane) * Math.min(1, dt * 14);

      const playerZ = 0.87;
      const isSliding = s.slideTimer > 0 && s.jumpOffset <= 2;

      for (let i = s.entities.length - 1; i >= 0; i -= 1) {
        const ent = s.entities[i];
        ent.z += speed * dt;
        if (ent.z > 1.04) {
          s.entities.splice(i, 1);
          continue;
        }
        const pos = projectTrack(ent.lane, ent.z, W, H);
        if (Math.abs(ent.z - playerZ) < 0.062 && Math.abs(ent.lane - s.currentLane) < 0.44) {
          const outcome = resolveCollision(ent, { jumpOffset: s.jumpOffset, isSliding, warp: s.warp });
          if (outcome.type !== 'dodged') {
            s.score = Math.max(0, s.score + outcome.pointsDelta);
            s.warp = outcome.nextWarp;
            if (outcome.type === 'collect') {
              s.coins += 1;
              setCoins(s.coins);
            } else {
              s.hitFlash = 1;
            }
            const color = outcome.type === 'hit' ? '#FF4D5A' : ent.kind === 'gem' ? '#38D399' : '#FFBE3C';
            s.popups.push({
              x: pos.x,
              y: pos.y - 36,
              text: outcome.pointsDelta > 0 ? `+${outcome.pointsDelta}` : `${outcome.pointsDelta}`,
              color,
              alpha: 1
            });
            setScore(s.score);
            setWarp(s.warp);
            s.entities.splice(i, 1);
            continue;
          }
        }
        if (ent.kind === 'coin' || ent.kind === 'gem') {
          const sz = (38 * pos.scale) | 0;
          const lift = (ent.yLift * pos.scale) | 0;
          ctx.drawImage(sprites[ent.kind], (pos.x - sz / 2) | 0, (pos.y - sz - lift) | 0, sz, sz);
        } else {
          drawObstacle(ctx, ent.kind, pos);
        }
      }

      const playerPos = projectTrack(s.currentLane, playerZ, W, H);
      drawRunnerModel(
        ctx,
        playerPos.x,
        playerPos.y,
        s.jumpOffset,
        isSliding,
        s.stridePhase,
        (s.targetLane - s.currentLane) * 0.22
      );

      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let i = s.popups.length - 1; i >= 0; i -= 1) {
        const p = s.popups[i];
        p.y -= 55 * dt;
        p.alpha -= dt * 1.6;
        if (p.alpha <= 0) {
          s.popups.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x | 0, p.y | 0);
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
  }, [stopLoops]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!simRef.current.running) return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') moveLane(-1);
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') moveLane(1);
      else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') triggerJump();
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') triggerSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopLoops();
    };
  }, [moveLane, stopLoops, triggerJump, triggerSlide]);

  return {
    canvasRef,
    status,
    score,
    warp,
    coins,
    zone,
    timeLeft,
    bestScore,
    startGame,
    moveLane,
    triggerJump,
    triggerSlide,
    steerFromPointer
  };
}

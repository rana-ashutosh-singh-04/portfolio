import { GAME_CONFIG } from '../data/gameConfig.js';

/**
 * Projects a 3D track lane (-1, 0, 1) and normalized depth z (0..1)
 * onto 2D canvas coordinates for the Subway Code Runner vanishing-point view.
 *
 * @param {number} lane
 * @param {number} z
 * @param {number} width
 * @param {number} height
 * @returns {{ x: number, y: number, halfTrack: number, scale: number }}
 */
export function projectTrack(lane, z, width, height) {
  const hy = height * 0.27;
  const by = height * 0.96;
  const depth = Math.pow(z, 1.72);
  const y = hy + (by - hy) * depth;
  const halfTrack = 28 + (width * 0.42 - 28) * depth;
  const x = width / 2 + lane * (halfTrack * 0.62);
  const scale = 0.26 + depth * 0.95;
  return { x, y, halfTrack, scale };
}

/**
 * Returns true when the countdown sits inside the Underground Subway tunnel window.
 * @param {number} timeLeft
 * @returns {boolean}
 */
export function isUndergroundZone(timeLeft) {
  const { minTimeLeft, maxTimeLeft } = GAME_CONFIG.undergroundWindow;
  return timeLeft <= maxTimeLeft && timeLeft >= minTimeLeft;
}

/**
 * Pure collision outcome evaluator (unit-testable in Vitest).
 *
 * @param {{ kind: string, yLift?: number }} entity
 * @param {{ jumpOffset: number, isSliding: boolean, warp: number }} player
 * @returns {{ type: 'collect' | 'hit' | 'dodged', pointsDelta: number, nextWarp: number }}
 */
export function resolveCollision(entity, player) {
  if (entity.kind === 'coin' || entity.kind === 'gem') {
    const canGrab = !entity.yLift || player.jumpOffset > 14;
    if (!canGrab) return { type: 'dodged', pointsDelta: 0, nextWarp: player.warp };
    const base = entity.kind === 'gem' ? 25 : 10;
    const pointsDelta = Math.round(base * player.warp);
    const bump = entity.kind === 'gem' ? 0.25 : 0.12;
    const nextWarp = Math.min(3.0, Number((player.warp + bump).toFixed(2)));
    return { type: 'collect', pointsDelta, nextWarp };
  }

  const clearedHurdle = entity.kind === 'hurdle' && player.jumpOffset > 28;
  const duckedBeam = entity.kind === 'beam' && player.isSliding;
  if (clearedHurdle || duckedBeam) {
    return { type: 'dodged', pointsDelta: 0, nextWarp: player.warp };
  }

  return { type: 'hit', pointsDelta: -10, nextWarp: 1.0 };
}

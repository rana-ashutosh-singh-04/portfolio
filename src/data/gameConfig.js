/**
 * Configuration constants for Section 08 (Subway Code Runner mini-game).
 */
export const GAME_CONFIG = {
  durationSeconds: 30,
  canvasWidth: 880,
  canvasHeight: 380,
  lanes: [-1, 0, 1],
  undergroundWindow: { minTimeLeft: 9, maxTimeLeft: 20 },
  storageKey: 'rana_subwayrun_best',
  gravity: 980,
  jumpVelocity: 430,
  slideDurationSec: 0.65
};

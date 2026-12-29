import { describe, expect, it } from 'vitest';
import { isUndergroundZone, projectTrack, resolveCollision } from '../runnerPhysics.js';

describe('runnerPhysics', () => {
  it('projects near depth wider and lower than far depth', () => {
    const far = projectTrack(1, 0.1, 880, 380);
    const near = projectTrack(1, 0.9, 880, 380);
    expect(near.y).toBeGreaterThan(far.y);
    expect(near.halfTrack).toBeGreaterThan(far.halfTrack);
    expect(near.scale).toBeGreaterThan(far.scale);
  });

  it('activates underground subway zone between 9s and 20s remaining', () => {
    expect(isUndergroundZone(25)).toBe(false);
    expect(isUndergroundZone(20)).toBe(true);
    expect(isUndergroundZone(14)).toBe(true);
    expect(isUndergroundZone(9)).toBe(true);
    expect(isUndergroundZone(5)).toBe(false);
  });

  it('scores ground coins and gems with warp multiplier', () => {
    const coinRes = resolveCollision(
      { kind: 'coin', yLift: 0 },
      { jumpOffset: 0, isSliding: false, warp: 1.5 }
    );
    expect(coinRes.type).toBe('collect');
    expect(coinRes.pointsDelta).toBe(15);
    expect(coinRes.nextWarp).toBe(1.62);

    const gemRes = resolveCollision(
      { kind: 'gem', yLift: 0 },
      { jumpOffset: 0, isSliding: false, warp: 2.0 }
    );
    expect(gemRes.type).toBe('collect');
    expect(gemRes.pointsDelta).toBe(50);
    expect(gemRes.nextWarp).toBe(2.25);
  });

  it('requires jumping to grab elevated coins and clear hurdles', () => {
    expect(
      resolveCollision({ kind: 'coin', yLift: 42 }, { jumpOffset: 0, isSliding: false, warp: 1 })
        .type
    ).toBe('dodged');
    expect(
      resolveCollision({ kind: 'coin', yLift: 42 }, { jumpOffset: 30, isSliding: false, warp: 1 })
        .type
    ).toBe('collect');
    expect(
      resolveCollision({ kind: 'hurdle' }, { jumpOffset: 40, isSliding: false, warp: 1.5 }).type
    ).toBe('dodged');
    expect(
      resolveCollision({ kind: 'hurdle' }, { jumpOffset: 0, isSliding: false, warp: 1.5 })
    ).toEqual({ type: 'hit', pointsDelta: -10, nextWarp: 1.0 });
  });

  it('allows sliding under overhead beams and penalizes train hits', () => {
    expect(
      resolveCollision({ kind: 'beam' }, { jumpOffset: 0, isSliding: true, warp: 2 }).type
    ).toBe('dodged');
    expect(
      resolveCollision({ kind: 'beam' }, { jumpOffset: 0, isSliding: false, warp: 2 }).type
    ).toBe('hit');
    expect(
      resolveCollision({ kind: 'train' }, { jumpOffset: 50, isSliding: true, warp: 2 }).type
    ).toBe('hit');
  });
});

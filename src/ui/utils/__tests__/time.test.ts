import { describe, expect, it } from 'vitest';
import {
  getEffectiveForgeSeconds,
  getQuickForgeMultiplier,
  timeVisualiser,
} from '../time';

describe('getQuickForgeMultiplier', () => {
  it('returns 1 at level 0 and clamps negative levels', () => {
    expect(getQuickForgeMultiplier(0)).toBe(1);
    expect(getQuickForgeMultiplier(-5)).toBe(1);
  });

  it('applies 10% + 0.5% per level through level 19', () => {
    expect(getQuickForgeMultiplier(1)).toBeCloseTo(0.895, 6);
    expect(getQuickForgeMultiplier(2)).toBeCloseTo(0.89, 6);
    expect(getQuickForgeMultiplier(10)).toBeCloseTo(0.85, 6);
    expect(getQuickForgeMultiplier(19)).toBeCloseTo(0.805, 6);
  });

  it('returns 0.7 at level 20 and clamps levels above 20', () => {
    expect(getQuickForgeMultiplier(20)).toBe(0.7);
    expect(getQuickForgeMultiplier(25)).toBe(0.7);
  });
});

describe('getEffectiveForgeSeconds', () => {
  it('returns 0 for non-positive or non-finite base seconds', () => {
    expect(getEffectiveForgeSeconds(0, 20, true)).toBe(0);
    expect(getEffectiveForgeSeconds(-100, 0, false)).toBe(0);
    expect(getEffectiveForgeSeconds(Number.NaN, 0, false)).toBe(0);
    expect(getEffectiveForgeSeconds(Number.POSITIVE_INFINITY, 0, false)).toBe(
      0
    );
  });

  it('stacks Quick Forge and Cole multiplicatively', () => {
    // 1000s * 0.7 (QF 20) * 0.75 (Cole) = 525s
    expect(getEffectiveForgeSeconds(1000, 20, true)).toBeCloseTo(525, 6);
    // Without Cole: 1000s * 0.7 = 700s
    expect(getEffectiveForgeSeconds(1000, 20, false)).toBeCloseTo(700, 6);
    // Cole only: 1000s * 0.75 = 750s
    expect(getEffectiveForgeSeconds(1000, 0, true)).toBeCloseTo(750, 6);
  });
});

describe('timeVisualiser', () => {
  it('formats 0 seconds as "0 Seconds"', () => {
    expect(timeVisualiser(0, 0, false)).toBe('0 Seconds');
    expect(timeVisualiser(-10, 0, false)).toBe('0 Seconds');
  });

  it('uses singular vs plural units correctly', () => {
    expect(timeVisualiser(1, 0, false)).toBe('1 Second');
    expect(timeVisualiser(2, 0, false)).toBe('2 Seconds');
    expect(timeVisualiser(60, 0, false)).toBe('1 Minute');
    expect(timeVisualiser(120, 0, false)).toBe('2 Minutes');
    expect(timeVisualiser(3600, 0, false)).toBe('1 Hour');
    expect(timeVisualiser(7200, 0, false)).toBe('2 Hours');
    expect(timeVisualiser(86400, 0, false)).toBe('1 Day');
    expect(timeVisualiser(172800, 0, false)).toBe('2 Days');
    expect(timeVisualiser(86400 + 3600 + 60 + 1, 0, false)).toBe(
      '1 Day 1 Hour 1 Minute 1 Second'
    );
  });

  it('produces no leading or trailing spaces', () => {
    const formatted = timeVisualiser(3665, 10, true);
    expect(formatted).toBe(formatted.trim());
    expect(formatted.startsWith(' ')).toBe(false);
    expect(formatted.endsWith(' ')).toBe(false);
  });
});

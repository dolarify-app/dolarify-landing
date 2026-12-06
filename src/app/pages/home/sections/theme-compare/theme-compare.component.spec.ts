import { describe, expect, it } from 'vitest';
import { clampComparePercent } from './theme-compare.component';

describe('clampComparePercent', () => {
  it('keeps the handle inside the phone screen', () => {
    expect(clampComparePercent(-20)).toBe(4);
    expect(clampComparePercent(0)).toBe(4);
    expect(clampComparePercent(50)).toBe(50);
    expect(clampComparePercent(100)).toBe(96);
    expect(clampComparePercent(140)).toBe(96);
  });

  it('falls back to the middle position for invalid input', () => {
    expect(clampComparePercent(Number.NaN)).toBe(50);
    expect(clampComparePercent(Number.POSITIVE_INFINITY)).toBe(50);
  });
});

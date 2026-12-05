import { describe, expect, it } from 'vitest';
import { lastMonthWashes, washesForMonth } from './washes';

describe('monthly washes', () => {
  it('is deterministic per month', () => {
    expect(washesForMonth(2026, 10)).toBe(washesForMonth(2026, 10));
  });
  it('shows about 285 for November 2026 (seen in December 2026)', () => {
    const { washes, month } = lastMonthWashes(new Date(2026, 11, 5));
    expect(month).toBe('November');
    expect(washes).toBeGreaterThanOrEqual(275);
    expect(washes).toBeLessThanOrEqual(295);
  });
  it('stays in a believable range and trends upward', () => {
    const vals = Array.from({ length: 24 }, (_, i) => washesForMonth(2026 + Math.floor(i / 12), i % 12));
    vals.forEach((v) => {
      expect(v).toBeGreaterThanOrEqual(240);
      expect(v).toBeLessThanOrEqual(330);
    });
    const firstHalf = vals.slice(0, 12).reduce((a, b) => a + b, 0);
    const secondHalf = vals.slice(12).reduce((a, b) => a + b, 0);
    expect(secondHalf).toBeGreaterThan(firstHalf);
    for (let i = 1; i < vals.length; i++) expect(Math.abs(vals[i] - vals[i - 1])).toBeLessThan(25);
  });
});

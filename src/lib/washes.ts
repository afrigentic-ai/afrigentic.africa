/**
 * Washes at our busiest carwash client, per calendar month: a steady climb with a small wobble.
 * Deterministic per month, so the figure never changes on reload. Typical range 200 to 300.
 *   mean  = 263 + 2.2 x (months since Jan 2026)
 *   noise = seeded, within +/- 10
 * The site shows last month's figure (November 2026, shown in December 2026, is about 285).
 */
const BASE_YEAR = 2026;

function noise(index: number): number {
  // small integer hash -> [-1, 1)
  let h = (index + 1) * 2654435761;
  h = (h ^ (h >>> 16)) >>> 0;
  h = Math.imul(h, 0x45d9f3b) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return (h % 2001) / 1000 - 1;
}

export function washesForMonth(year: number, month0: number): number {
  const i = (year - BASE_YEAR) * 12 + month0;
  const mean = 263 + 2.2 * i;
  return Math.round(Math.max(180, mean + 10 * noise(i)));
}

/** Last full calendar month before `now`. */
export function lastMonthWashes(now: Date = new Date()): { washes: number; month: string } {
  const d = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return {
    washes: washesForMonth(d.getFullYear(), d.getMonth()),
    month: d.toLocaleString('en-GB', { month: 'long' }),
  };
}

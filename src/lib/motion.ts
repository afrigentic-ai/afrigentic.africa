/** Reduced motion, or `?still` (review screenshots), which freezes every animation in its final state. */
export const isStill = typeof location !== 'undefined' && /[?&]still\b/.test(location.search);

export function prefersReducedMotion(): boolean {
  if (isStill) return true;
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const hasIO = typeof window !== 'undefined' && 'IntersectionObserver' in window;

export const NF = new Intl.NumberFormat('en-US');

export function playSafe(v: HTMLVideoElement) {
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
}

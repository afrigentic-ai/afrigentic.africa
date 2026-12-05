import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function startLenis(): Lenis {
  if (!lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, wheelMultiplier: 1, autoRaf: true });
  }
  return lenis;
}

export function stopLenis() {
  lenis?.destroy();
  lenis = null;
}

export function getLenis() {
  return lenis;
}

/** Scroll to an element or the top, through Lenis when it is running. */
export function scrollToTarget(target: HTMLElement | number, immediate = false) {
  if (lenis) lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -84, immediate });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  else target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
}

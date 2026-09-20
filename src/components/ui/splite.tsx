import { Suspense, lazy, useEffect, useState } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

// Delay mounting the heavy Spline runtime until the browser is idle (or 1.5s as fallback)
// so that LCP and INP on the hero are not blocked by the ~2 MB physics/runtime payload.
const useIdleMount = (): boolean => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (typeof ric === 'function') {
      ric(() => {
        if (!cancelled) setReady(true);
      }, { timeout: 1500 });
    } else {
      const t = setTimeout(() => {
        if (!cancelled) setReady(true);
      }, 1500);
      return () => {
        cancelled = true;
        clearTimeout(t);
      };
    }
    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
};

const Placeholder = ({ className }: { className?: string }) => (
  <div className={`flex items-center justify-center ${className ?? ''}`}>
    <div className="w-10 h-10 border-4 border-[#FC6A3B]/30 border-t-[#FC6A3B] rounded-full animate-spin" />
  </div>
);

export function SplineScene({ scene, className }: SplineSceneProps) {
  const ready = useIdleMount();

  if (!ready) return <Placeholder className={className} />;

  return (
    <Suspense fallback={<Placeholder className={className} />}>
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}

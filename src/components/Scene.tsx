import { useEffect, useRef } from 'react';
import type { SceneModule } from '@/scenes/index';

type Kind = 'carwash' | 'stall' | 'office' | 'signal';

const loaders: Record<Kind, () => Promise<{ default: SceneModule }>> = {
  carwash: () => import('@/scenes/carwash'),
  stall: () => import('@/scenes/stall'),
  office: () => import('@/scenes/office'),
  signal: () => import('@/scenes/signal'),
};

interface Props {
  kind: Kind;
  className?: string;
  theme?: 'light' | 'dark';
  label?: string;
  /** extra data-* attributes the scene reads (e.g. { line: '0.7' } becomes data-line) */
  data?: Record<string, string>;
}

/** Mounts one of the hand-built SVG/canvas scenes, loaded on demand, and tears it down on unmount. */
export default function Scene({ kind, className, theme = 'light', label, data }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let handle: { destroy(): void } | null = null;
    let cancelled = false;
    loaders[kind]().then((m) => {
      if (!cancelled && el.isConnected) handle = m.default.mount(el);
    });
    return () => {
      cancelled = true;
      handle?.destroy();
      // scenes append their own nodes; clear them so a remount starts clean
      if (el) el.replaceChildren();
    };
  }, [kind]);

  const dataAttrs = Object.fromEntries(Object.entries(data ?? {}).map(([k, v]) => [`data-${k}`, v]));
  return (
    <div
      ref={ref}
      className={className}
      data-theme={theme}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...dataAttrs}
    />
  );
}

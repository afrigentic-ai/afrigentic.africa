import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  children: ReactNode;
  /** Faint dot-grid texture behind the content. */
  texture?: boolean;
  /** Warm ambient glow centred behind the content. */
  glow?: boolean;
  /** Lift the surface slightly above the page background. */
  tone?: 'background' | 'raised';
  className?: string;
  /** Applied to the inner max-width container. */
  innerClassName?: string;
}

/**
 * Standard home-page section shell: consistent vertical rhythm, max width and
 * the optional texture/glow treatments used across the site.
 */
const Section = ({
  id,
  children,
  texture = false,
  glow = false,
  tone = 'background',
  className,
  innerClassName,
}: SectionProps) => (
  <section
    id={id}
    className={cn(
      'relative overflow-hidden border-b border-border',
      tone === 'raised' ? 'bg-card' : 'bg-background',
      className
    )}
  >
    {texture && (
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.10)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
    )}

    {glow && (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-primary opacity-[0.05] blur-[120px] pointer-events-none" />
    )}

    <div
      className={cn(
        'relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-24',
        innerClassName
      )}
    >
      {children}
    </div>
  </section>
);

export default Section;

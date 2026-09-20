import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import Reveal from './Reveal';

interface SectionHeaderProps {
  /** Small uppercase label above the title, e.g. "Our Products". */
  eyebrow?: string;
  /** Optional icon rendered inside the eyebrow pill. */
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  /** Left-align instead of the default centred treatment. */
  align?: 'center' | 'left';
  className?: string;
}

/**
 * The shared section heading: an eyebrow pill, a Playfair title and a muted
 * subtitle. Matches the centred header treatment used on Company-website.
 */
const SectionHeader = ({
  eyebrow,
  icon: Icon,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeaderProps) => {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'mb-14',
        centered ? 'text-center max-w-3xl mx-auto' : 'max-w-[640px]',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              'inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/[0.06] mb-5',
              centered && 'mx-auto'
            )}
          >
            {Icon ? (
              <Icon className="w-3.5 h-3.5 text-primary-strong" />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            )}
            <span className="font-mono text-[11px] tracking-[2px] uppercase text-primary-strong">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}

      <Reveal delay={eyebrow ? 100 : 0}>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={200}>
          <p
            className={cn(
              'mt-5 text-lg text-muted-foreground font-montserrat leading-relaxed',
              centered && 'mx-auto max-w-2xl'
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeader;

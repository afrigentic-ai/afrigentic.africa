import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/layouts/section/Reveal';
import { cn } from '@/lib/utils';

interface Org {
  name: string;
  role: string;
  href?: string;
}

/**
 * Everyone Afrigentic works with, in one grid. Clients are businesses running
 * agents in production; collaborators are the studios we build alongside. Both
 * are drawn from what is already published on the site, so nothing here is a
 * claim we cannot back up.
 */
const network: Org[] = [
  { name: 'DrinkSwig & Organic Bistro', role: 'Client · Hospitality' },
  { name: 'GHR Garage', role: 'Client · Automotive' },
  { name: 'Blackpaw Innovations', role: 'Collaborator', href: 'https://www.blackpawinnovations.com/' },
  { name: 'Appify', role: 'Collaborator', href: 'https://appify.co.ke/' },
  { name: 'Makewave', role: 'Collaborator', href: 'https://www.makewave.online/' },
];

/**
 * Crosshairs on the interior intersections, after the "logo cloud" pattern by
 * Efferd. They turn a flat row of names into a structured block without adding
 * any chrome of their own.
 */
const Crosshair = ({ className }: { className?: string }) => (
  <span
    aria-hidden
    className={cn('pointer-events-none absolute z-10 text-border select-none', className)}
  >
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
    </svg>
  </span>
);

const Partnerships = () => {
  return (
    <section className="relative bg-muted border-t border-b border-border overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-16">
        {/* Headline relationship */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[auto_1px_1fr] gap-8 md:gap-10 items-center pb-12">
            <div className="flex flex-col items-start gap-3.5">
              <span className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70">
                Official Regional Partner
              </span>
              {/* self-start matters: a flex column stretches its children across
                  the cross axis, which is horizontal, and that beats w-auto and
                  stretches the mark out of its 700x267 ratio. */}
              <img
                src="/brand/lua-logo-web.png"
                alt="Lua AI"
                width={700}
                height={267}
                className="self-start h-[34px] w-auto"
              />
            </div>

            <div className="hidden md:block w-px h-14 bg-border" />

            <div className="flex items-center justify-between gap-6 flex-wrap">
              <p className="text-[15px] leading-relaxed text-muted-foreground font-montserrat max-w-[560px]">
                Afrigentic is the{' '}
                <span className="text-foreground font-semibold">
                  East Africa implementation partner of Lua AI
                </span>
                , deploying enterprise-grade agent infrastructure for organizations across the
                region.
              </p>
              <a
                href="https://heylua.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-primary-strong whitespace-nowrap hover:text-primary transition-colors"
              >
                About the partnership
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* The network */}
        <Reveal delay={120}>
          <p className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70 mb-6 text-center">
            Building alongside
          </p>

          <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-border">
            {network.map((o) => {
              const body = (
                <>
                  <span className="text-[14.5px] font-bold text-foreground leading-tight text-center">
                    {o.name}
                  </span>
                  <span className="font-mono text-[9.5px] tracking-[1.4px] uppercase text-muted-foreground/70 mt-2 text-center">
                    {o.role}
                  </span>
                </>
              );
              const shell =
                'relative flex flex-col items-center justify-center min-h-[104px] px-5 py-7 border-r border-b border-border transition-colors duration-300 hover:bg-background';
              return o.href ? (
                <a
                  key={o.name}
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={shell}
                >
                  {body}
                </a>
              ) : (
                <div key={o.name} className={shell}>
                  {body}
                </div>
              );
            })}

            {/* Interior intersections of the 5-up row */}
            <Crosshair className="hidden lg:block -top-[5px] left-[20%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -top-[5px] left-[40%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -top-[5px] left-[60%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -top-[5px] left-[80%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -bottom-[5px] left-[20%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -bottom-[5px] left-[40%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -bottom-[5px] left-[60%] -translate-x-1/2" />
            <Crosshair className="hidden lg:block -bottom-[5px] left-[80%] -translate-x-1/2" />
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/case-studies"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[1.5px] uppercase text-primary-strong hover:text-primary transition-colors"
            >
              See what we built
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Partnerships;

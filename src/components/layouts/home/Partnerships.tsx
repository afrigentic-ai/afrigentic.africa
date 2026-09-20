import { Link } from 'react-router-dom';

interface Collaborator {
  name: string;
  href: string;
}

const collaborators: Collaborator[] = [
  { name: 'Blackpaw Innovations', href: 'https://www.blackpawinnovations.com/' },
  { name: 'Appify', href: 'https://appify.co.ke/' },
  { name: 'Makewave', href: 'https://www.makewave.online/' },
];

/**
 * Businesses already running Afrigentic agents. Names and sectors only, these
 * are drawn from the published case studies, so nothing here is a claim we
 * can't back up. Add a logo and the roll can become a logo bar.
 */
const clients: { name: string; sector: string }[] = [
  { name: 'DrinkSwig & Organic Bistro', sector: 'Events · Hospitality' },
  { name: 'GHR Garage', sector: 'Automotive · Service' },
];

/**
 * The Lua AI partnership and the collaborator roll, combined into one band.
 * These were previously two separate sliver sections (LuaBand, Collaborators)
 * that each cost a section transition without earning one.
 */
const Partnerships = () => {
  return (
    <section className="bg-muted border-t border-b border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-11">
        {/* Lua AI, the headline partnership */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1px_1fr] gap-8 md:gap-10 items-center">
          <div className="flex flex-col gap-3.5">
            <span className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70">
              Official Regional Partner
            </span>
            <img src="/brand/lua-logo-web.png" alt="Lua AI" className="h-[34px] w-auto" />
          </div>

          <div className="hidden md:block w-px h-14 bg-card" />

          <div className="flex items-center justify-between gap-6 flex-wrap">
            <p className="text-[15px] leading-relaxed text-muted-foreground font-montserrat max-w-[560px]">
              Afrigentic is the{' '}
              <span className="text-foreground font-semibold">
                East Africa implementation partner of Lua AI
              </span>{' '}
            , deploying enterprise-grade agent infrastructure for organizations across the region.
            </p>
            <a
              href="https://heylua.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-primary-strong whitespace-nowrap hover:text-brand-orange-light transition-colors"
            >
              About the partnership →
            </a>
          </div>
        </div>

        {/* Proof bar, who is already running agents in production. */}
        <div className="mt-9 pt-7 border-t border-border">
          <p className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70 mb-5 text-center">
            Already running Afrigentic agents
          </p>
          <div className="flex items-stretch justify-center gap-x-10 gap-y-5 flex-wrap">
            {clients.map((c) => (
              <div key={c.name} className="text-center">
                <div className="text-[15px] font-bold text-foreground leading-tight">
                  {c.name}
                </div>
                <div className="font-mono text-[10px] tracking-[1.5px] uppercase text-muted-foreground/70 mt-1">
                  {c.sector}
                </div>
              </div>
            ))}
            <Link
              to="/case-studies"
              className="self-center text-[13.5px] font-semibold text-primary-strong hover:text-brand-orange-light transition-colors whitespace-nowrap"
            >
              See what we built →
            </Link>
          </div>
        </div>

        {/* Collaborators */}
        <div className="mt-8 pt-7 border-t border-border flex items-center justify-center gap-x-7 gap-y-3 flex-wrap">
          <span className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70">
            Working alongside
          </span>
          {collaborators.map((c, i) => (
            <div key={c.name} className="flex items-center gap-x-7">
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                {c.name}
              </a>
              {i < collaborators.length - 1 && <span className="text-muted-foreground/40">·</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partnerships;

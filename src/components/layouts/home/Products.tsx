import { Link } from 'react-router-dom';
import { Boxes } from 'lucide-react';
import Section from '@/components/layouts/section/Section';
import SectionHeader from '@/components/layouts/section/SectionHeader';
import Reveal from '@/components/layouts/section/Reveal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Product {
  name: string;
  channel: string;
  tagline: string;
  description: string;
  /** Tiles alternate between wide and narrow to form the bento rhythm. */
  wide?: boolean;
  /** Oversized figure shown on wide tiles, the way a bento carries a stat. */
  figure?: { value: string; caption: string };
}

const products: Product[] = [
  {
    name: "AgentX",
    channel: "Lives in · M-Pesa Till / Paybill",
    tagline: "The accounts agent inside your Till.",
    description:
      "Sits inside your M-Pesa Till or Paybill and records every payment, reconciles automatically, and keeps your books current, without a single manual entry.",
    wide: true,
    figure: { value: "0", caption: "manual entries" },
  },
  {
    name: "MonkeySee",
    channel: "WhatsApp + Dashboard",
    tagline: "Your premises, as live numbers.",
    description:
      "An intelligent surveillance agent that turns what happens on-site into stats and alerts, delivered to owners on WhatsApp and a full dashboard we host for you.",
  },
  {
    name: "Odoo WhatsApp Agent",
    channel: "WhatsApp × Odoo",
    tagline: "The analytics Odoo won't give you.",
    description:
      "Advanced business analytics on WhatsApp, derived from your Odoo data, the insights Odoo holds but doesn't surface natively, delivered where you already chat.",
  },
  {
    name: "LinkedIn Automations",
    channel: "LinkedIn",
    tagline: "A brand that posts itself.",
    description:
      "A content agent that scans trusted sources, fact-checks what it finds, and posts to LinkedIn in your pre-approved voice, keeping your brand visible and credible.",
    wide: true,
    figure: { value: "24/7", caption: "always publishing" },
  },
];

type Shape = 'square' | 'circle' | 'diamond' | 'diamond-outline';

interface Capability {
  title: string;
  description: string;
  shape: Shape;
}

/**
 * The capability areas behind the products. Rendered as a light strip rather
 * than a second card grid, these used to be a separate Services section that
 * repeated the same layout and message as the products above.
 */
const capabilities: Capability[] = [
  {
    title: 'Conversational Agents',
    description: 'WhatsApp and voice agents, in English or Swahili.',
    shape: 'square',
  },
  {
    title: 'Automated Bookkeeping',
    description: 'M-Pesa and cash straight into clean books.',
    shape: 'circle',
  },
  {
    title: 'Workflow Automation',
    description: 'Flows that reconcile, chase, and remind on their own.',
    shape: 'diamond',
  },
  {
    title: 'Custom AI Solutions',
    description: 'Bespoke agents built around your operation.',
    shape: 'diamond-outline',
  },
];

const Mark = ({ shape }: { shape: Shape }) => {
  const base = 'w-[13px] h-[13px]';
  if (shape === 'square') return <span className="w-3 h-3 bg-primary rounded-[3px]" />;
  if (shape === 'circle') return <span className={`${base} border-[2.5px] border-primary rounded-full`} />;
  if (shape === 'diamond') return <span className={`${base} bg-primary rotate-45`} />;
  return <span className={`${base} border-[2.5px] border-primary rounded-[3px] rotate-45`} />;
};

const Products = () => {
  return (
    <Section id="products" innerClassName="pt-20 pb-14">
      <SectionHeader
        eyebrow="What We Build"
        icon={Boxes}
        title="Meet the team you're hiring."
        subtitle="A growing lineup of production-ready agents. Each one lives where your business already runs."
      />

      {/* Bento: wide tiles carry an oversized figure, narrow tiles stay text-led,
          so the grid reads as a composition rather than four identical cards. */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-fr">
        {products.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 90}
            className={`h-full ${p.wide ? 'md:col-span-2' : 'md:col-span-1'}`}
          >
            <div className="group h-full rounded-2xl bg-background border border-border p-8 shadow-md transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10.5px] tracking-[1.5px] uppercase text-muted-foreground bg-accent px-2.5 py-1 rounded-full">
                  {p.channel}
                </span>
                {/* Live-status dot: signal teal, so orange stays reserved for actions. */}
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-60 animate-ping-slow" />
                  <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-signal" />
                </span>
              </div>

              <div className={p.figure ? 'sm:flex sm:items-start sm:gap-9' : ''}>
                <div className="flex-1">
                  <h3 className="text-[1.6rem] font-bold text-foreground tracking-tight mb-2">
                    {p.name}
                  </h3>
                  <p className="text-[15px] font-semibold text-primary mb-3 font-montserrat">
                    {p.tagline}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-muted-foreground font-montserrat">
                    {p.description}
                  </p>
                </div>

                {p.figure && (
                  <div className="shrink-0 mt-6 sm:mt-1 sm:w-[132px] sm:text-right">
                    <div
                      className="font-bold leading-none bg-clip-text text-transparent bg-gradient-to-b from-brand-orange-light via-primary to-brand-orange-deep"
                      style={{ fontSize: 'clamp(2.6rem,4.4vw,3.6rem)', letterSpacing: '-0.04em' }}
                    >
                      {p.figure.value}
                    </div>
                    <div className="font-mono text-[10px] tracking-[1.5px] uppercase text-muted-foreground/70 mt-2">
                      {p.figure.caption}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mt-14 pt-10 border-t border-border">
          <p className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-muted-foreground/70 mb-8 text-center">
            Built on
          </p>

          {/* Hairline-divided grid rather than cards, after the "feature section
              with hover effects" pattern by Manu Arora (Aceternity UI). Rules and
              a hover accent instead of borders and fills. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <div
                key={c.title}
                className={cn(
                  'group/cap relative flex flex-col py-9 px-7 transition-colors duration-300',
                  // Interior rules only, resolved per breakpoint:
                  'border-border',
                  'border-t first:border-t-0',                        // 1 col: rule between rows
                  'sm:border-t-0 sm:[&:nth-child(n+3)]:border-t',     // 2 col: rule above row 2
                  'sm:border-l sm:[&:nth-child(2n+1)]:border-l-0',    // 2 col: rule between columns
                  'lg:[&:nth-child(n+3)]:border-t-0',                 // 4 col: single row, no row rule
                  'lg:border-l lg:first:border-l-0'                   // 4 col: rule between all
                )}
              >
                {/* Hover wash */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/[0.07] to-transparent opacity-0 transition-opacity duration-300 group-hover/cap:opacity-100" />

                {/* Left accent bar, grows in on hover */}
                <span className="pointer-events-none absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-r bg-primary transition-all duration-300 group-hover/cap:h-10" />

                <span className="relative mb-5 w-[30px] h-[30px] rounded-lg bg-primary/[0.14] flex items-center justify-center">
                  <Mark shape={c.shape} />
                </span>

                <h3 className="relative text-[15.5px] font-bold text-foreground leading-tight mb-2 transition-transform duration-300 group-hover/cap:translate-x-1.5">
                  {c.title}
                </h3>
                <p className="relative text-[13px] leading-relaxed text-muted-foreground font-montserrat">
                  {c.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="sm">
              <Link to="/services">Explore all services →</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default Products;

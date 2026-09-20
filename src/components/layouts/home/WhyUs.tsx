import Reveal from '@/components/layouts/section/Reveal';

interface Reason {
  tag: string;
  title: string;
  description: string;
}

const reasons: Reason[] = [
  {
    tag: 'Speed',
    title: 'Live in weeks, not months',
    description: 'Your first working automation running in a matter of weeks, not a quarter-long build.',
  },
  {
    tag: 'Fit',
    title: 'On the tools you already use',
    description: 'M-Pesa, WhatsApp, Sheets, your CRM. No new app for your team to learn.',
  },
  {
    tag: 'Control',
    title: 'Human-in-the-loop by design',
    description: 'Agents draft and act. You keep approval and oversight where it matters.',
  },
  {
    tag: 'Partner',
    title: 'One team, end to end',
    description: 'Discovery, build, deployment, and support, from a single accountable partner.',
  },
];

/**
 * A horizontal trust band, divided rather than carded. This deliberately breaks
 * the run of card grids either side of it so the page changes gear.
 */
const WhyUs = () => {
  return (
    <section id="why" className="relative overflow-hidden bg-card border-b border-accent">
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--signal)/0.07)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-mono text-[11px] tracking-[3px] uppercase text-primary-strong mb-4">
              Why Afrigentic
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-foreground">
              Built to earn your trust, not just your signature.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-accent">
          {reasons.map((r, i) => (
            <Reveal key={r.tag} delay={i * 100}>
              <div className="h-full px-0 lg:px-7 py-5 lg:py-0">
                <div className="font-mono text-[11px] tracking-[2px] uppercase text-primary-strong mb-3">
                  {r.tag}
                </div>
                <h3 className="text-[1.05rem] font-bold text-foreground mb-2 leading-tight">
                  {r.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted-foreground font-montserrat">
                  {r.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

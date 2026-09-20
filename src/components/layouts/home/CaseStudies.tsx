import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/layouts/section/Reveal';
import { cn } from '@/lib/utils';

interface CaseStudy {
  category: string;
  title: string;
  challenge: string;
  built: string;
  /**
   * The measured outcome, in the client's own numbers, e.g.
   * "Reconciliation cut from 6 hrs/week to 20 minutes".
   *
   * TODO: ask each client for one hard number and fill this in. A case study
   * that states the problem and the build but not the result is the single
   * weakest point in the site's credibility. Renders only when present, so
   * nothing unverified ships in the meantime.
   */
  result?: string;
  videoUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    category: 'Events · Hospitality',
    title: 'DrinkSwig & Organic Bistro',
    challenge: 'Event feedback and M-Pesa reconciliation were inconsistent and manual.',
    built: 'QR payments, automated bookkeeping, and WhatsApp feedback collection working together.',
    result: 'Higher engagement and returning customers after events.',
    videoUrl: 'https://www.youtube.com/embed/97GJDgRGgiA',
  },
  {
    category: 'ICT · Personal Brand',
    title: 'LinkedIn Automation',
    challenge: 'A firm struggled to post consistently and represent its brand on LinkedIn.',
    built: 'An agent that curates industry developments, validates them, and posts in a pre-approved format.',
    result: 'Reinforced the firm\u2019s standing as a reputable brand in the ICT space.',
    videoUrl: 'https://www.youtube.com/embed/xHG2vmN_SX8',
  },
  {
    category: 'Automotive · Service',
    title: 'GHR Garage',
    challenge: 'Appointments, service records, and follow-ups were managed by hand, and opportunities slipped.',
    built: 'Automated scheduling, service reminders, and customer communication.',
    result: 'Owners verify daily vehicle counts remotely, enabling data-driven staffing decisions.',
    videoUrl: 'https://www.youtube.com/embed/kl6PJn4B6Po',
  },
];

/**
 * Editorial rows rather than a card grid: each study alternates side to side,
 * separated by hairlines. This is a third visual register on the page, distinct
 * from the Products bento and the capability grid, and it gives the videos far
 * more room than three narrow cards did.
 */
const CaseStudies = () => {
  return (
    <section id="work" className="relative overflow-hidden bg-background border-b border-border">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-20">
        <Reveal>
          <div className="max-w-3xl mb-16">
            <p className="font-mono text-[11px] tracking-[3px] uppercase text-primary-strong mb-4">
              Proof of Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-5">
              Real businesses, real automations.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground font-montserrat">
              A few of the systems we&apos;ve shipped for businesses across East Africa.
            </p>
          </div>
        </Reveal>

        <div>
          {caseStudies.map((study, i) => (
            <Reveal key={study.title} delay={i * 80}>
              <article
                className={cn(
                  'group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12',
                  i !== 0 && 'border-t border-border'
                )}
              >
                {/* Video */}
                <div
                  className={cn(
                    'lg:col-span-7',
                    i % 2 === 1 && 'lg:order-2'
                  )}
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-muted">
                    <iframe
                      src={study.videoUrl}
                      title={study.title}
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0 block"
                    />
                  </div>
                </div>

                {/* Copy */}
                <div className={cn('lg:col-span-5', i % 2 === 1 && 'lg:order-1')}>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span
                      className="font-bold leading-none text-foreground/10 tabular-nums"
                      style={{ fontSize: 'clamp(2.6rem,4vw,3.4rem)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10.5px] tracking-[1.5px] uppercase text-primary-strong">
                      {study.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-[1.75rem] font-bold text-foreground tracking-tight mb-5">
                    {study.title}
                  </h3>

                  <dl className="space-y-3.5">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[1.5px] uppercase text-muted-foreground/70 mb-1">
                        Challenge
                      </dt>
                      <dd className="text-[14.5px] leading-relaxed text-muted-foreground font-montserrat">
                        {study.challenge}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[1.5px] uppercase text-muted-foreground/70 mb-1">
                        What we built
                      </dt>
                      <dd className="text-[14.5px] leading-relaxed text-muted-foreground font-montserrat">
                        {study.built}
                      </dd>
                    </div>
                    {study.result && (
                      <div className="pt-3.5 border-t border-border">
                        <dt className="font-mono text-[10px] tracking-[1.5px] uppercase text-signal mb-1">
                          Result
                        </dt>
                        <dd className="text-[15px] leading-relaxed text-foreground font-semibold font-montserrat">
                          {study.result}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 pt-10 border-t border-border text-center">
            <Button asChild variant="outline" size="lg" className="group">
              <Link to="/case-studies">
                View all case studies
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CaseStudies;

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/layouts/section/Reveal';
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY} from '@/config/contacts';

const CallToAction = () => {
  return (
    <section className="relative overflow-hidden bg-card py-24">
      {/* Dot-grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.10)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-primary opacity-[0.06] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-primary-strong mb-5">
            Get Started
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-foreground">
            Ready to transform
            <br />
            your operations?
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 mb-10 text-lg text-muted-foreground font-montserrat leading-relaxed max-w-xl mx-auto">
            Book a free call and we&apos;ll map one automation you could have running in weeks.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <Link to="/book-call">
                Book a Call
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="group w-full sm:w-auto">
              <Link to="/case-studies">
                See our work
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <p className="mt-5 font-mono text-[11.5px] text-muted-foreground">
            30 minutes · free · no obligation, or call{' '}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="text-primary-strong hover:text-brand-orange-light transition-colors"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default CallToAction;

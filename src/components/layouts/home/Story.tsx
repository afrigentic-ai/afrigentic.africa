import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/layouts/section/Reveal';

/**
 * A single centred column. This used to be a two-up with a striped placeholder
 * standing in for a photo that was never supplied; an empty frame said less
 * than no frame at all, so the copy now carries the section on its own.
 */
const Story = () => {
  return (
    <section id="story" className="relative bg-muted border-b border-border overflow-hidden">
      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 py-24 text-center">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-primary-strong mb-4">
            Our Story
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-6 text-foreground">
            Crafting Africa&apos;s intelligent future.
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-lg leading-relaxed text-muted-foreground font-montserrat mb-9">
            We connect M-Pesa, WhatsApp, Bolt, and your CRM into workflows that run themselves.
            Whether you&apos;re reconciling daily transactions, chasing dead leads, or managing a
            fleet, Afrigentic builds the automation your team has been waiting for, backed by the
            enterprise infrastructure of Lua AI.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <Button asChild variant="outline" size="lg" className="group">
            <Link to="/about">
              About us
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Story;

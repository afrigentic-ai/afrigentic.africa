import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SplineScene } from '@/components/ui/splite';
import { Spotlight } from '@/components/ui/spotlight';
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY} from '@/config/contacts';

const SPLINE_SCENE = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

const Hero = () => {
  return (
    <section
      id="top"
      className="relative w-full min-h-screen overflow-hidden flex flex-col bg-background"
    >
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="hsl(var(--primary))"
      />

      {/* Ground, after the grid-and-horizon hero pattern by Berat Berkay
          Gokdemir: a hairline grid for structure, a wide horizon glow at the
          lower edge for depth, and a vignette so neither reaches the corners.
          The glow is brand orange; the grid is plain light, so the background
          stays neutral. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground) / 0.045) 1px, transparent 1px),' +
            'linear-gradient(90deg, hsl(var(--foreground) / 0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Horizon */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none"
        style={{
          background:
            'radial-gradient(70% 100% at 50% 118%, hsl(var(--primary) / 0.30) 0%, hsl(var(--primary) / 0.10) 42%, transparent 70%)',
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(125% 95% at 50% 38%, transparent 34%, hsl(var(--background)) 100%)',
        }}
      />

      <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-primary opacity-[0.08] blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row w-full">
        {/* Left, copy */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:pl-16 lg:pr-0 pt-32 pb-20 lg:py-0">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/[0.06] mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="font-mono text-[11px] tracking-[2px] uppercase text-primary-strong">
                East Africa Partner · Lua AI
              </span>
            </div>

            <h1
              className="font-extrabold leading-[1.04] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.9rem,5.4vw,4.4rem)', letterSpacing: '-0.03em' }}
            >
              <span className="block text-foreground">Hire your first</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-b from-brand-orange-light via-primary to-brand-orange-deep">
                digital employee.
              </span>
            </h1>

            <p className="text-[1.15rem] leading-relaxed text-foreground/70 max-w-[510px] mb-5">
              We design, build and deploy production AI agents for enterprises across Africa. Integrated with the systems your teams already run on, and live in weeks.
            </p>

            <p className="font-mono text-[12.5px] leading-[1.7] text-muted-foreground max-w-[430px] mb-9">
              Human-in-the-loop by design. Agents draft and act,
              <span className="text-primary-strong"> oversight stays with your team.</span>
            </p>

            <div className="flex flex-wrap gap-3.5">
              <Button asChild size="lg">
                <Link to="/book-call">
                  Book a Free Call
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="group">
                <Link to="/case-studies">
                  See it in action
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Risk reversal, says what the call actually is, before they click. */}
            <p className="mt-4 flex items-center gap-2 font-mono text-[11.5px] text-muted-foreground">
              <Phone className="w-3.5 h-3.5 text-primary-strong" />
              30 minutes · free · no obligation, or call{' '}
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="text-primary-strong hover:text-brand-orange-light transition-colors"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </div>

        {/* Right, interactive robot */}
        <div className="flex-1 relative hidden lg:flex items-center min-h-screen">
          <SplineScene scene={SPLINE_SCENE} className="w-full h-full" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <p className="font-mono text-[10px] tracking-[2px] uppercase">Scroll</p>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;

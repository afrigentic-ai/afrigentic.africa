import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Lightbulb, Globe, Award, ChevronRight } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => { setIsVisible(true); }, []);

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center overflow-x-hidden">
      {/* Hero */}
      <section className="relative w-full py-24 md:py-32 flex items-center justify-center overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-[3px] uppercase text-primary-strong">About Afrigentic</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-foreground"
          >
            Building Africa's Agent Layer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10"
          >
            We help African businesses automate, scale, and save time through tailored AI solutions that make a measurable impact.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="/services"
              className="inline-flex items-center px-6 py-3 rounded-full bg-primary hover:bg-brand-orange-light text-foreground font-semibold transition-all duration-300 hover:scale-105"
            >
              Explore Our Work <ChevronRight className="ml-2 h-4 w-4" />
            </a>
            <Link
              to="/book-call"
              className="inline-flex items-center px-6 py-3 rounded-full border border-primary/40 text-muted-foreground hover:bg-primary/8 hover:border-primary/70 hover:text-foreground font-semibold transition-all duration-300"
            >
              Book a Call <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Journey */}
      <section className="w-full max-w-6xl py-16 md:py-20 bg-background mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">Timeline</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">Our Journey</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From a small idea to Africa's growing leader in applied AI automation.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
          <div className="grid grid-cols-1 gap-12 md:gap-16">
            <JourneyStep icon={<Users className="w-5 h-5 text-foreground" />} title="Where It Began" text="Afrigentic started with a single belief, that small African businesses deserve access to powerful, intelligent automation that saves time and drives growth. What began as a few simple projects has become a growing movement of AI-driven transformation." year="2022" direction="left" />
            <JourneyStep icon={<Globe className="w-5 h-5 text-foreground" />} title="Expanding Our Impact" text="From helping small enterprises automate daily tasks to working with startups and social enterprises, our work has touched industries from logistics to fashion, transforming how businesses operate and grow." year="2023" direction="right" />
            <JourneyStep icon={<Award className="w-5 h-5 text-foreground" />} title="The Future" text="We are scaling our reach across Africa, building intelligent systems, nurturing local talent, and helping organizations unlock efficiency through customized AI tools built for their unique challenges." year="Present" direction="left" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="w-full max-w-6xl py-16 md:py-20 bg-card border border-border mx-auto px-4 sm:px-8 rounded-3xl mb-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">Purpose</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            To make AI accessible, practical, and valuable for African businesses through intelligent automation and hands-on collaboration.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MissionCard icon={<Users className="w-6 h-6 text-primary-strong" />} title="Empower Businesses" text="We help businesses reclaim time by automating manual, repetitive processes, allowing teams to focus on creativity, strategy, and customer relationships." />
          <MissionCard icon={<Lightbulb className="w-6 h-6 text-primary-strong" />} title="Innovate Locally" text="Our automations are built for local challenges, from payment systems to customer engagement, showing that world-class innovation can be made in Africa, for Africa." />
          <MissionCard icon={<Globe className="w-6 h-6 text-primary-strong" />} title="Build Inclusively" text="We work with diverse partners to ensure everyone, from small business owners to large organizations, can leverage AI for growth and opportunity." />
          <MissionCard icon={<Award className="w-6 h-6 text-primary-strong" />} title="Deliver Impact" text="Our work is measured not by technology alone, but by the lives and businesses transformed through efficiency, insight, and better decision-making." />
        </div>
      </section>

      {/* Vision */}
      <section className="w-full max-w-6xl py-16 bg-background mx-auto px-4 sm:px-8 text-center">
        <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">Vision</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">Our Vision</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          An Africa where intelligent automation drives growth, inclusion, and creativity.
        </p>
      </section>

    </main>
  );
};

const MissionCard = ({ icon, title, text }: { icon: JSX.Element; title: string; text: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="bg-background p-6 md:p-8 rounded-xl border border-border hover:border-primary/40 transition-all duration-300 group hover:-translate-y-1"
  >
    <div className="flex items-center mb-4">
      {icon}
      <h3 className="ml-3 text-xl font-semibold text-foreground">{title}</h3>
    </div>
    <p className="text-muted-foreground leading-relaxed text-sm">{text}</p>
  </motion.div>
);

const JourneyStep = ({
  icon, title, text, year, direction
}: {
  icon: JSX.Element; title: string; text: string; year: string; direction: 'left' | 'right';
}) => (
  <motion.div
    initial={{ opacity: 0, x: direction === 'left' ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`flex flex-col md:flex-row items-center ${direction === 'right' ? 'md:flex-row-reverse' : ''}`}
  >
    <div className={`md:w-1/2 ${direction === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12'} mb-6 md:mb-0`}>
      <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors">
        <p className="font-mono text-xs text-primary-strong mb-2">{year}</p>
        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
      </div>
    </div>
    <div className="relative flex items-center justify-center z-10 rounded-full w-12 h-12 bg-primary shadow-[0_0_16px_rgba(252,106,59,0.4)]">
      {icon}
    </div>
  </motion.div>
);

export default About;

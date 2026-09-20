import { BrainCircuitIcon, LineChartIcon, TimerIcon, GaugeIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface PartnersAndStatsProps {
  onSectionChange?: (sectionId: string) => void;
}

const PartnersAndStats: React.FC<PartnersAndStatsProps> = ({ onSectionChange }) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const stats = [
    {
      value: "40%",
      label: "Time Saved on Routine Tasks",
      description: "Teams automating with Afrigentic eliminate 40% of their weekly admin load, data entry, reminders, reconciliation, reports.",
      icon: <TimerIcon className="text-primary-strong" strokeWidth={1.5} size={32} />,
    },
    {
      value: "<2 wks",
      label: "Time to First Live Automation",
      description: "From first call to a running automation in under two weeks, integrated with M-Pesa, WhatsApp, or your existing tools.",
      icon: <BrainCircuitIcon className="text-primary-strong" strokeWidth={1.5} size={32} />,
    },
    {
      value: "3 hrs",
      label: "Daily Time Reclaimed",
      description: "Afrigentic automations give operations teams back an average of 3 hours per day, redirected to growth and decision-making.",
      icon: <GaugeIcon className="text-primary-strong" strokeWidth={1.5} size={32} />,
    },
    {
      value: "X2",
      label: "Accelerated Business Growth",
      description: "Clients processing the same workload with half the manual effort, or doubling output without new hires.",
      icon: <LineChartIcon className="text-primary-strong" strokeWidth={1.5} size={32} />,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (onSectionChange) onSectionChange("partnersAndStats");
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [onSectionChange]);

  return (
    <section ref={sectionRef} className="py-20 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">Impact & Value</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Results That Matter
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Afrigentic empowers African enterprises with intelligent automation, measurable efficiency, and strategic business impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`relative overflow-hidden rounded-2xl bg-background border border-border p-6 transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_24px_rgba(252,106,59,0.1)] ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                {stat.icon}
                <span className="text-4xl font-bold text-foreground">{stat.value}</span>
              </div>
              <div className="text-xs font-mono tracking-wide text-primary-strong uppercase mb-3">{stat.label}</div>
              <p className="text-muted-foreground/70 text-sm leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersAndStats;

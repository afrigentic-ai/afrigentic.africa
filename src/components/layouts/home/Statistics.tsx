import { BrainCircuitIcon, GaugeIcon, LineChartIcon, TimerIcon } from "lucide-react";
import { useEffect, useRef } from "react";

interface StatisticsProps {
  onSectionChange?: (sectionId: string) => void;
}

const Statistics: React.FC<StatisticsProps> = ({ onSectionChange }) => {
  const stats = [
    { value: "40%", label: "Time Saved on Repetitive Tasks", icon: <TimerIcon className="text-[#E8722A]" size={24} /> },
    { value: "100%", label: "Seamless Automation Integration", icon: <BrainCircuitIcon className="text-[#E8722A]" size={24} /> },
    { value: "Exec", label: "Executive-Grade AI Solutions", icon: <GaugeIcon className="text-[#E8722A]" size={24} /> },
    { value: "X2", label: "Accelerated Business Growth", icon: <LineChartIcon className="text-[#E8722A]" size={24} /> },
  ];

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!onSectionChange) return;
    const section = sectionRef.current;
    if (!section) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) onSectionChange("statistics"); },
      { threshold: 0.5 }
    );
    observer.observe(section);
    return () => { observer.disconnect(); };
  }, [onSectionChange]);

  return (
    <section ref={sectionRef} className="py-24 bg-[#2D2018] border-t border-[#2D2018]">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-4">Impact & Value</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5EDE8] tracking-tight">
          Results That Speak
        </h2>
        <p className="text-lg text-[#A08070] mb-16">
          Measurable results that redefine how African enterprises operate.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-2xl bg-[#1A1210] border border-[#2D2018] transition-all duration-300 hover:border-[#E8722A]/40 hover:shadow-[0_0_24px_rgba(232,114,42,0.1)] hover:scale-105"
            >
              <div className="flex flex-col items-center justify-center p-10 min-h-[200px]">
                <div className="flex items-center justify-center w-12 h-12 mb-5 rounded-full bg-[#E8722A]/10 border border-[#E8722A]/20">
                  {stat.icon}
                </div>
                <span className="text-5xl md:text-6xl font-bold text-[#F5EDE8] mb-4">{stat.value}</span>
                <div className="font-mono text-xs tracking-wide text-[#E8722A] uppercase text-center">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;

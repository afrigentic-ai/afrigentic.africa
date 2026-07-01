import { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAIText } from '../../../hooks/useAIText';
import { CONTACT_PHONE } from "../../../config/contacts";

interface CallToActionProps {
  onSectionChange?: (section: string) => void;
}

const CallToAction = ({ onSectionChange }: CallToActionProps) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { text, loading } = useAIText();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-[#2D2018] border-t border-[#2D2018]"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E8722A] opacity-[0.04] blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">Get Started</p>

          <h2
            className={`text-4xl md:text-5xl font-bold mb-6 text-[#F5EDE8] tracking-tight transition-all duration-700 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Ready to Transform <br /> Your Operations?
          </h2>

          <p
            className={`text-lg text-[#A08070] mb-10 leading-relaxed transition-all duration-700 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {text}
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-semibold bg-[#E8722A] hover:bg-[#F08C4A] text-[#F5EDE8] shadow-[0_0_20px_rgba(232,114,42,0.3)] hover:shadow-[0_0_32px_rgba(232,114,42,0.5)] transition-all duration-300 w-full sm:w-auto text-center"
            >
              Book a Call
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/case-studies"
              className="group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-semibold border border-[#E8722A]/40 text-[#A08070] hover:bg-[#E8722A]/8 hover:border-[#E8722A]/70 hover:text-[#F5EDE8] transition-all duration-300 w-full sm:w-auto text-center"
            >
              See Our Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

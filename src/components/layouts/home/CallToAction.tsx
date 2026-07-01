import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_PHONE } from '../../../config/contacts';

const CallToAction = () => {
  return (
    <section className="relative overflow-hidden bg-[#2D2018]">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-[#E8722A] opacity-[0.05] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[760px] mx-auto px-6 md:px-8 py-28 text-center">
        <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-5">
          Get Started
        </p>
        <h2 className="text-[clamp(2.2rem,4vw,3.3rem)] font-extrabold tracking-tight leading-[1.08] mb-5 text-[#F5EDE8]">
          Ready to transform your operations?
        </h2>
        <p className="text-[1.15rem] leading-relaxed text-[#C9B4A6] mb-10 max-w-[520px] mx-auto">
          Book a free call and we&apos;ll map one automation you could have running in weeks.
        </p>
        <div className="flex gap-3.5 justify-center flex-wrap">
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-[15.5px] bg-[#E8722A] text-[#F5EDE8] shadow-[0_12px_34px_-8px_rgba(232,114,42,0.55)] hover:bg-[#F08C4A] transition-all duration-300"
          >
            Book a Call
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-[15.5px] border border-[#E8722A]/40 text-[#D9C4B6] hover:bg-[#E8722A]/[0.08] hover:text-[#F5EDE8] transition-all duration-300"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

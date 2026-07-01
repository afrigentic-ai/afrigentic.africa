import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_PHONE } from '../../../config/contacts';

const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(165deg,#241811 0%,#1A1210 48%,#160F0C 100%)' }}
    >
      {/* Ambient glows */}
      <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#E8722A] opacity-[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-36 -right-20 w-[420px] h-[420px] rounded-full bg-[#E8722A] opacity-[0.05] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 pt-32 pb-28 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        {/* Left copy */}
        <div>
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#E8722A]/30 bg-[#E8722A]/[0.06] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8722A]" />
            <span className="font-mono text-[11px] tracking-[2px] uppercase text-[#E8722A]">
              East Africa Partner · Lua AI
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.04] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.9rem,5.4vw,4.4rem)', letterSpacing: '-0.03em' }}
          >
            <span className="text-[#F5EDE8]">Building Africa&apos;s</span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#F08C4A] via-[#E8722A] to-[#C4591E]">
              agent layer.
            </span>
          </h1>

          <p className="text-[1.15rem] leading-relaxed text-[#C9B4A6] max-w-[480px] mb-5">
            Afrigentic builds AI agents — digital employees — for businesses across Africa.
            From WhatsApp bookkeepers to workflows that run themselves, we turn manual
            operations into automated ones.
          </p>

          <p className="font-mono text-[12.5px] leading-[1.7] text-[#8A7060] max-w-[400px] mb-9">
            400,000 SMEs close in Kenya every year from poor bookkeeping.
            <span className="text-[#E8722A]"> We&apos;re fixing that.</span>
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-semibold text-[15px] bg-[#E8722A] text-[#F5EDE8] shadow-[0_10px_30px_-8px_rgba(232,114,42,0.55)] hover:bg-[#F08C4A] transition-all duration-300 hover:scale-[1.03]"
            >
              <Phone className="w-4 h-4" />
              Book a Free Call
            </a>
            <Link
              to="/case-studies"
              className="group inline-flex items-center gap-2.5 px-7 py-[15px] rounded-full font-semibold text-[15px] border border-[#E8722A]/35 text-[#D9C4B6] hover:bg-[#E8722A]/[0.08] hover:text-[#F5EDE8] transition-all duration-300"
            >
              See it in action
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right: WhatsApp bookkeeper mock */}
        <div className="flex justify-center">
          <div className="w-[310px] bg-[#0E0A08] border border-[#3D2E22] rounded-[34px] p-3.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="bg-[#160F0C] rounded-[24px] overflow-hidden">
              {/* chat header */}
              <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-[#2D2018] bg-[#1A1210]">
                <span className="w-[34px] h-[34px] rounded-full bg-[#E8722A] inline-flex items-center justify-center font-extrabold text-[#0E0A08] text-[15px]">A</span>
                <div>
                  <div className="text-[13.5px] font-bold text-[#F5EDE8] leading-tight">Afrigentic Bookkeeper</div>
                  <div className="text-[10.5px] text-[#2DB87A] font-mono">● online</div>
                </div>
              </div>
              {/* chat body */}
              <div className="px-3.5 py-4 flex flex-col gap-2.5 min-h-[330px] justify-end">
                <div className="self-end max-w-[78%] bg-[#E8722A] text-[#0E0A08] px-3.5 py-2.5 rounded-[14px_14px_4px_14px] font-mono text-[12px] leading-snug font-semibold">
                  [M-PESA]<br />KSh 4,500
                </div>
                <div className="self-start max-w-[82%] bg-[#2D2018] text-[#EBD9CC] px-3.5 py-2.5 rounded-[14px_14px_14px_4px] text-[13px] leading-relaxed">
                  Logged ✅<br />
                  <span className="font-mono text-[11px] text-[#A08070]">SALE · Soda ×3 crates<br />KES 4,500 · cash</span>
                </div>
                <div className="self-end max-w-[78%] bg-[#E8722A] text-[#0E0A08] px-3.5 py-2.5 rounded-[14px_14px_4px_14px] text-[13px] leading-snug font-medium">
                  Faida ya leo?
                </div>
                <div className="self-start max-w-[82%] bg-[#2D2018] text-[#EBD9CC] px-3.5 py-2.5 rounded-[14px_14px_14px_4px] text-[13px] leading-relaxed">
                  Today so far:<br />
                  <span className="text-[#F5EDE8] font-bold">Sales KES 18,200</span><br />
                  <span className="text-[#F5EDE8] font-bold">Profit KES 6,750</span><br />
                  <span className="font-mono text-[10.5px] text-[#8A7060]">14 transactions · updated 4:12pm</span>
                </div>
              </div>
              {/* input */}
              <div className="flex items-center gap-2 px-3.5 py-3 border-t border-[#2D2018] bg-[#1A1210]">
                <div className="flex-1 bg-[#0E0A08] rounded-full px-3.5 py-2 text-[12px] text-[#5C4A3C]">Message</div>
                <span className="w-[30px] h-[30px] rounded-full bg-[#E8722A] inline-flex items-center justify-center text-[#0E0A08] font-extrabold">➤</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

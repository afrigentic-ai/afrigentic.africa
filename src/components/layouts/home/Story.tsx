import { Link } from 'react-router-dom';

const Story = () => {
  return (
    <section id="story" className="bg-[#0E0A08] border-b border-[#2D2018]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* Image placeholder — drop in a real team / on-site photo */}
        <div
          className="relative aspect-[4/3] rounded-[20px] overflow-hidden border border-[#2D2018] flex items-center justify-center"
          style={{
            background:
              'repeating-linear-gradient(135deg,#1A1210,#1A1210 12px,#160F0C 12px,#160F0C 24px)',
          }}
        >
          <div className="text-center">
            <div className="w-14 h-14 rounded-[14px] bg-[#E8722A]/[0.12] flex items-center justify-center mx-auto mb-3.5">
              <span className="w-5 h-5 border-[2.5px] border-[#E8722A] rounded-[5px] rotate-45" />
            </div>
            <div className="font-mono text-[11px] tracking-[1.5px] text-[#5C4A3C] uppercase">
              team / on-site photo
            </div>
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-4">
            Our Story
          </p>
          <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-tight leading-[1.1] mb-5 text-[#F5EDE8]">
            Crafting Africa&apos;s intelligent future.
          </h2>
          <p className="text-[1.05rem] leading-[1.7] text-[#A08070] mb-7">
            We connect M-Pesa, WhatsApp, Bolt, and your CRM into workflows that run themselves.
            Whether you&apos;re reconciling daily transactions, chasing dead leads, or managing a
            fleet — Afrigentic builds the automation your team has been waiting for, backed by the
            enterprise infrastructure of Lua AI.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E8722A]/50 text-[#E8722A] font-semibold text-[14.5px] hover:bg-[#E8722A] hover:text-[#F5EDE8] transition-all duration-200"
          >
            About us →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Story;

const LuaBand = () => {
  return (
    <section className="bg-[#0E0A08] border-t border-b border-[#2D2018]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-11 grid grid-cols-1 md:grid-cols-[auto_1px_1fr] gap-8 md:gap-10 items-center">
        <div className="flex flex-col gap-3.5">
          <span className="font-mono text-[10.5px] tracking-[2.5px] uppercase text-[#5C4A3C]">
            Official Regional Partner
          </span>
          <img src="/brand/lua-logo-web.png" alt="Lua AI" className="h-[34px] w-auto" />
        </div>

        <div className="hidden md:block w-px h-14 bg-[#2D2018]" />

        <div className="flex items-center justify-between gap-6 flex-wrap">
          <p className="text-[15px] leading-relaxed text-[#A08070] max-w-[560px]">
            Afrigentic is the{" "}
            <span className="text-[#F5EDE8] font-semibold">
              East Africa implementation partner of Lua AI
            </span>{" "}
            — deploying enterprise-grade agent infrastructure for organizations across the region.
          </p>
          <a
            href="https://heylua.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#E8722A] whitespace-nowrap hover:text-[#F08C4A] transition-colors"
          >
            About the partnership →
          </a>
        </div>
      </div>
    </section>
  );
};

export default LuaBand;

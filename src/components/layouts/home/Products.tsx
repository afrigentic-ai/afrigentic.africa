interface Product {
  name: string;
  channel: string;
  tagline: string;
  description: string;
}

const products: Product[] = [
  {
    name: "AgentX",
    channel: "Lives in · M-Pesa Till / Paybill",
    tagline: "The accounts agent inside your Till.",
    description:
      "Sits inside your M-Pesa Till or Paybill and records every payment, reconciles automatically, and keeps your books current — without a single manual entry.",
  },
  {
    name: "MonkeySee",
    channel: "WhatsApp + Dashboard",
    tagline: "Your premises, as live numbers.",
    description:
      "An intelligent surveillance agent that turns what happens on-site into stats and alerts — delivered to owners on WhatsApp and a full dashboard we host for you.",
  },
  {
    name: "Odoo WhatsApp Agent",
    channel: "WhatsApp × Odoo",
    tagline: "The analytics Odoo won't give you.",
    description:
      "Advanced business analytics on WhatsApp, derived from your Odoo data — the insights Odoo holds but doesn't surface natively, delivered where you already chat.",
  },
  {
    name: "LinkedIn Automations",
    channel: "LinkedIn",
    tagline: "A brand that posts itself.",
    description:
      "A content agent that scans trusted sources, fact-checks what it finds, and posts to LinkedIn in your pre-approved voice — keeping your brand visible and credible.",
  },
];

const Products = () => {
  return (
    <section id="products" className="bg-[#1A1210] border-b border-[#2D2018]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        <div className="max-w-[640px] mb-14">
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-4">
            Our Products
          </p>
          <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-tight leading-[1.1] mb-4 text-[#F5EDE8]">
            Digital employees, ready to hire.
          </h2>
          <p className="text-[1.05rem] leading-relaxed text-[#A08070]">
            A growing lineup of production-ready agents — each one lives where your business already runs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {products.map((p) => (
            <div
              key={p.name}
              className="bg-[#0E0A08] border border-[#2D2018] rounded-[18px] p-8 transition-colors duration-300 hover:border-[#E8722A]/40"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10.5px] tracking-[1.5px] uppercase text-[#A08070] bg-[#2D2018] px-2.5 py-1 rounded-full">
                  {p.channel}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8722A]" />
              </div>
              <h3 className="text-[1.6rem] font-extrabold text-[#F5EDE8] tracking-tight mb-2">
                {p.name}
              </h3>
              <p className="text-[15px] font-semibold text-[#E8722A] mb-3">{p.tagline}</p>
              <p className="text-[14.5px] leading-relaxed text-[#A08070]">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

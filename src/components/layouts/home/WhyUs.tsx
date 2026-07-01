interface Reason {
  tag: string;
  title: string;
  description: string;
}

const reasons: Reason[] = [
  {
    tag: 'Speed',
    title: 'Live in weeks, not months',
    description: 'Your first working automation running in a matter of weeks — not a quarter-long build.',
  },
  {
    tag: 'Fit',
    title: 'On the tools you already use',
    description: 'M-Pesa, WhatsApp, Sheets, your CRM. No new app for your team to learn.',
  },
  {
    tag: 'Control',
    title: 'Human-in-the-loop by design',
    description: 'Agents draft and act — you keep approval and oversight where it matters.',
  },
  {
    tag: 'Partner',
    title: 'One team, end to end',
    description: 'Discovery, build, deployment, and support — from a single accountable partner.',
  },
];

const WhyUs = () => {
  return (
    <section id="why" className="bg-[#2D2018] border-b border-[#3D2E22]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-4">
            Why Afrigentic
          </p>
          <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-tight leading-[1.1] text-[#F5EDE8]">
            Built to earn your trust, not just your signature.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r) => (
            <div key={r.tag} className="bg-[#160F0C] border border-[#3D2E22] rounded-2xl p-7">
              <div className="font-mono text-[11px] tracking-wide uppercase text-[#E8722A] mb-3.5">
                {r.tag}
              </div>
              <h3 className="text-[1.15rem] font-bold text-[#F5EDE8] mb-2.5 leading-tight">
                {r.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#8A7060]">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

import { Link } from 'react-router-dom';

interface Service {
  n: string;
  title: string;
  description: string;
  shape: 'square' | 'circle' | 'diamond' | 'diamond-outline';
}

const services: Service[] = [
  {
    n: '01',
    title: 'Conversational Agents',
    description:
      'WhatsApp and voice agents that log sales, answer customers, and follow up on leads — in English or Swahili, no app to install.',
    shape: 'square',
  },
  {
    n: '02',
    title: 'Automated Bookkeeping',
    description:
      'Every transaction recorded, reconciled, and reported. M-Pesa and cash flowing straight into clean books your accountant can trust.',
    shape: 'circle',
  },
  {
    n: '03',
    title: 'Workflow Automation',
    description:
      'Connect M-Pesa, WhatsApp, Bolt, and your CRM into flows that run themselves — reconciling payments, chasing renewals, sending reminders.',
    shape: 'diamond',
  },
  {
    n: '04',
    title: 'Custom AI Solutions',
    description:
      "Advisory, integration, and bespoke agents designed around your operation — backed by Lua AI's enterprise infrastructure.",
    shape: 'diamond-outline',
  },
];

const Mark = ({ shape }: { shape: Service['shape'] }) => {
  const base = 'w-[13px] h-[13px]';
  if (shape === 'square') return <span className="w-3 h-3 bg-[#E8722A] rounded-[3px]" />;
  if (shape === 'circle') return <span className={`${base} border-[2.5px] border-[#E8722A] rounded-full`} />;
  if (shape === 'diamond') return <span className={`${base} bg-[#E8722A] rotate-45`} />;
  return <span className={`${base} border-[2.5px] border-[#E8722A] rounded-[3px] rotate-45`} />;
};

const Services = () => {
  return (
    <section id="services" className="bg-[#0E0A08] border-b border-[#2D2018]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        <div className="max-w-[640px] mb-14">
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-4">
            What We Build
          </p>
          <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-tight leading-[1.1] mb-4 text-[#F5EDE8]">
            Digital employees for the work no one has time for.
          </h2>
          <p className="text-[1.05rem] leading-relaxed text-[#A08070]">
            Practical, scalable automation built on the tools you already use — M-Pesa, WhatsApp, Google Sheets, and your CRM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s) => (
            <div
              key={s.n}
              className="bg-[#1A1210] border border-[#2D2018] rounded-[18px] p-9 transition-colors duration-300 hover:border-[#E8722A]/40"
            >
              <div className="font-mono text-[12px] text-[#5C4A3C] mb-5">{s.n}</div>
              <div className="w-[34px] h-[34px] rounded-[9px] bg-[#E8722A]/[0.14] flex items-center justify-center mb-[18px]">
                <Mark shape={s.shape} />
              </div>
              <h3 className="text-[1.35rem] font-bold text-[#F5EDE8] mb-2.5">{s.title}</h3>
              <p className="text-[14.5px] leading-relaxed text-[#A08070]">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-11">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E8722A]/40 text-[#E8722A] font-semibold text-[14.5px] hover:bg-[#E8722A] hover:text-[#F5EDE8] transition-all duration-200"
          >
            Explore all services →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;

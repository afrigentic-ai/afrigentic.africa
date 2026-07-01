import { Link } from 'react-router-dom';

interface CaseStudy {
  category: string;
  title: string;
  challenge: string;
  built: string;
  videoUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    category: 'Events · Hospitality',
    title: 'DrinkSwig & Organic Bistro',
    challenge: 'Event feedback and M-Pesa reconciliation were inconsistent and manual.',
    built: 'QR payments, automated bookkeeping, and WhatsApp feedback collection working together.',
    videoUrl: 'https://www.youtube.com/embed/97GJDgRGgiA',
  },
  {
    category: 'ICT · Personal Brand',
    title: 'LinkedIn Automation',
    challenge: 'A firm struggled to post consistently and represent its brand on LinkedIn.',
    built: 'An agent that curates industry developments, validates them, and posts in a pre-approved format.',
    videoUrl: 'https://www.youtube.com/embed/xHG2vmN_SX8',
  },
  {
    category: 'Automotive · Service',
    title: 'GHR Garage',
    challenge: 'Appointments, service records, and follow-ups were managed by hand, and opportunities slipped.',
    built: 'Automated scheduling, service reminders, and customer communication.',
    videoUrl: 'https://www.youtube.com/embed/kl6PJn4B6Po',
  },
];

const CaseStudies = () => {
  return (
    <section id="work" className="bg-[#1A1210] border-b border-[#2D2018]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <p className="font-mono text-[11px] tracking-[3px] uppercase text-[#E8722A] mb-4">
            Proof of Work
          </p>
          <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-tight leading-[1.1] mb-4 text-[#F5EDE8]">
            Real businesses, real automations.
          </h2>
          <p className="text-[1.05rem] leading-relaxed text-[#A08070]">
            A few of the systems we&apos;ve shipped for businesses across East Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {caseStudies.map((study) => (
            <div
              key={study.title}
              className="bg-[#160F0C] border border-[#2D2018] rounded-[18px] overflow-hidden"
            >
              <div className="aspect-video bg-[#0E0A08]">
                <iframe
                  src={study.videoUrl}
                  title={study.title}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 block"
                />
              </div>
              <div className="p-6">
                <div className="font-mono text-[10.5px] tracking-[1.5px] uppercase text-[#E8722A] mb-2.5">
                  {study.category}
                </div>
                <h3 className="text-[1.2rem] font-bold text-[#F5EDE8] mb-3">{study.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-[#8A7060] mb-2">
                  <span className="text-[#C9B4A6] font-semibold">Challenge — </span>
                  {study.challenge}
                </p>
                <p className="text-[13.5px] leading-relaxed text-[#8A7060]">
                  <span className="text-[#C9B4A6] font-semibold">What we built — </span>
                  {study.built}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-11">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E8722A]/40 text-[#E8722A] font-semibold text-[14.5px] hover:bg-[#E8722A] hover:text-[#F5EDE8] transition-all duration-200"
          >
            View all case studies →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

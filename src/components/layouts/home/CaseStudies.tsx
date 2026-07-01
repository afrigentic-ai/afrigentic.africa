import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface CaseStudy {
  title: string;
  problem: string;
  solution: string;
  impact?: string;
  valueCreated?: string;
  videoUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    title: "DrinkSwig & Organic Bistro",
    problem: "Collecting event feedback and reconciling M-Pesa payments was inconsistent.",
    solution: "Afrigentic's automation used QR payments, automated bookkeeping, and WhatsApp feedback collection.",
    impact: "Higher engagement and returning customers after events.",
    videoUrl: "https://www.youtube.com/embed/97GJDgRGgiA",
  },
  {
    title: "LinkedIn Automations",
    problem: "Many professionals struggled to consistently post or represent their personal brands on LinkedIn.",
    solution: "This video shows a LinkedIn automation created for a business in ICT. It searches curated sources for relevant developments in the space, validates the truthfulness, and posts on LinkedIn in a pre-approved format.",
    valueCreated: "The business is able to reinforce its image as a reputable brand in the ICT space.",
    videoUrl: "https://www.youtube.com/embed/xHG2vmN_SX8",
  },
  {
    title: "GHR Garage",
    problem: "Managing customer appointments, service records, and follow-ups manually led to missed opportunities.",
    solution: "Afrigentic created an automated system for appointment scheduling, service reminders, and customer communication.",
    impact: "Improved customer retention, streamlined operations, and increased repeat business.",
    videoUrl: "https://www.youtube.com/embed/kl6PJn4B6Po",
  },
  {
    title: "Noist Apparel, Odamo Wear & Satin Revolution",
    problem: "Daily transactions for materials, tailors, and clients were manually recorded in notebooks.",
    solution: "Afrigentic created a voice-based system where entrepreneurs describe transactions via WhatsApp, which are logged automatically into Google Sheets.",
    impact: "Simplified bookkeeping through voice automation and real-time financial organization.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    title: "Tinlip Autocare",
    problem: "Manual WhatsApp reminders for policy renewals and payment tracking were tedious.",
    solution: "Afrigentic developed an automation that reminds users, tracks payments, and schedules future reminders automatically.",
    impact: "Eliminated repetitive admin tasks and improved customer experience.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

const CaseStudies = () => {
  const swiperRef = useRef<any>(null);

  return (
    <section className="py-24 bg-[#1A1210] border-t border-[#2D2018] w-full">
      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #E8722A;
          background: rgba(26, 18, 16, 0.9);
          border: 1px solid rgba(232, 114, 42, 0.3);
          width: 46px;
          height: 46px;
          border-radius: 50%;
          transition: all 0.25s ease-in-out;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: #E8722A;
          color: #F5EDE8;
          border-color: #E8722A;
          transform: scale(1.1);
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 16px;
          font-weight: bold;
        }
        .swiper-pagination-bullet {
          background: #5C4A3C;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #E8722A;
        }
        @media (max-width: 768px) {
          .swiper-button-next, .swiper-button-prev { width: 36px; height: 36px; }
        }
      `}</style>

      <div className="text-center mb-12 px-4">
        <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-4">Proof of Work</p>
        <h2 className="text-4xl font-bold text-[#F5EDE8] mb-4 tracking-tight">Case Studies</h2>
        <p className="text-[#A08070] max-w-2xl mx-auto text-lg">
          Real businesses, real transformations — powered by Afrigentic.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={40}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          className="rounded-2xl"
        >
          {caseStudies.map((study, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl bg-[#2D2018] border border-[#2D2018]">
                <iframe
                  src={study.videoUrl}
                  title={study.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-xl w-full md:w-1/2 h-[300px] border border-[#2D2018]"
                />
                <div className="text-left w-full md:w-1/2 space-y-3">
                  <h3 className="text-2xl font-semibold text-[#F5EDE8]">{study.title}</h3>
                  <p className="text-[#A08070] text-sm">
                    <span className="text-[#E8722A] font-semibold">Problem: </span>{study.problem}
                  </p>
                  <p className="text-[#A08070] text-sm">
                    <span className="text-[#E8722A] font-semibold">Solution: </span>{study.solution}
                  </p>
                  <p className="text-[#A08070] text-sm">
                    <span className="text-[#E8722A] font-semibold">Value Created: </span>
                    {study.impact || study.valueCreated}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CaseStudies;

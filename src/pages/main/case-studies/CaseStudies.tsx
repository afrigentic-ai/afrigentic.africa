// src/pages/CaseStudies.tsx
import { motion } from "framer-motion";
import { CONTACT_PHONE } from "../../../config/contacts";

const caseStudies = [
  {
    title: "DrinkSwig & Organic Bistro",
    industry: "Retail & Event Sales",
    problem:
      "Starting out as an events kombucha vendor, Drink Swig had two primary pain points: recording their sales as buyers crowded their station, and following up with buyers to get their feedback on the beverage.",
    solution:
      "Execute purchases through M-Pesa STK push, giving us both the amount and phone number. Amounts are recorded in Google Sheets, and phone numbers are used to send automatic WhatsApp messages asking how they found the drink.",
    impact: "Higher engagement and returning customers after events.",
    video: "https://www.youtube.com/embed/97GJDgRGgiA",
    gradient: "from-[#9E7B57] to-[#D6B691]",
  },
  {
    title: "LinkedIn Automations",
    industry: "Professional Branding",
    problem:
      "Many brands struggle to consistently post or present their industry presence on LinkedIn.",
    solution:
      "This video shows a LinkedIn automation created for a business in ICT. It searches curated sources for relevant developments in the space, validates the truthfulness, and posts on LinkedIn in a pre-approved format. The posts also cite the sources for verifiability.",
    impact:
      "The business is able to reinforce its image as a reputable brand in the ICT space.",
    video: "https://www.youtube.com/embed/xHG2vmN_SX8",
    gradient: "from-[#A56A45] to-[#E3B07C]",
  },
  {
    title: "GHR Garage — Smart Surveillance",
    industry: "Automotive Services",
    problem:
      "Manually counting vehicles serviced per day was inaccurate and time-consuming, making it impossible to verify staff claims or track throughput.",
    solution:
      "Afrigentic deployed a computer vision model on existing CCTV footage that automatically counts vehicles entering and exiting, logging results in real time.",
    impact:
      "Owners can now verify daily vehicle counts remotely — eliminating guesswork and enabling data-driven staffing decisions.",
    video: "https://www.youtube.com/embed/kl6PJn4B6Po",
    gradient: "from-[#6B4F2C] to-[#A8794C]",
  },
  {
    title: "Esports.Ke — X/Twitter Automated Posts",
    industry: "Gaming & Community",
    problem:
      "Esports.Ke is a Kenyan eSports community that had the difficulty of keeping up with what's going on in eSports on the continent and presenting this news to its community members.",
    solution:
      "An automation that scrapes X.com for the latest in eSports on the continent, formats and designs that into a template post in keeping with the brand's presentation, and posts that on X.com, once every two days.",
    impact:
      "Measurable improvement in the brand's perception as an industry leader, always keen on the most recent ongoings in the African electronics sports scene. They are increasingly grabbing the attention of an ignored market segment: esports enthusiasts who want to stay in the know—not just play.",
    video: "https://www.youtube.com/embed/otZiJKfDTOE",
    gradient: "from-[#7C4E1C] to-[#B8905E]",
  },
  {
    title: "Business Intelligence Agent — Miskka Skin Care",
    industry: "Beauty & Skincare",
    problem:
      "As Miskka scaled, the team faced two main challenges: getting instant visibility into business performance and reducing the time spent generating reports and maintaining operational data.",
    solution:
      "A conversational Business Intelligence Copilot that generates instant reports and insights on demand, while also enabling teams to update and manage business records through natural language. This reduces reporting delays and closes the gap between insight and execution.",
    impact:
      "Faster decision making without waiting on dashboards and reduced manual data entry and corrections.",
    video: "https://www.youtube.com/embed/BppfR7Qm2GA",
    gradient: "from-[#8B5E3C] to-[#C7A77A]",
  },
];

const CaseStudies = () => {
  return (
    <main className="min-h-screen bg-[#F5EBDD] text-[#3E2C18]">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#7A5C3D] via-[#5A3C24] to-[#3E2C18] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1603791452906-c4b40f9c7ed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Case Studies
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-[#E8D7C1] max-w-3xl mx-auto"
          >
            Real businesses. Real results. See how Afrigentic’s automations are
            transforming Africa’s enterprises.
          </motion.p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-20 bg-[#F5EBDD]">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-10 rounded-3xl shadow-md bg-gradient-to-br ${study.gradient} text-white flex flex-col md:flex-row items-center gap-10`}
            >
              {/* Video Section */}
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src={study.video}
                  title={study.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-[300px] md:h-[400px] rounded-2xl border-0"
                />
              </div>

              {/* Text Section */}
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold mb-2">{study.title}</h2>
                <p className="text-sm text-[#FBEEDC] mb-4 italic">
                  {study.industry}
                </p>

                <div className="space-y-3 text-[#FFF6EE]">
                  <p>
                    <span className="font-semibold text-white">Problem:</span>{" "}
                    {study.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Solution:</span>{" "}
                    {study.solution}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Impact:</span>{" "}
                    {study.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3E2C18] text-center text-[#F5EBDD]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Ready to Build Your Own Success Story?
          </h2>
          <p className="text-[#E8D7C1] mb-10 text-lg">
            Let’s explore how Afrigentic can create an automation that fits your
            business model perfectly — and amplifies your impact.
          </p>
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#8B5E3C] hover:bg-[#A8794C] text-white font-medium text-lg shadow-lg transition-all duration-300 hover:scale-105"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
};

export default CaseStudies;

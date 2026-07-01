import { motion } from "framer-motion";
import { Brain, Workflow, Bot, LineChart, Database, Zap, Eye, RefreshCw, Share2, Banknote } from "lucide-react";
import { CONTACT_PHONE } from "../../../config/contacts";

const Services = () => {
  const services = [
    {
      title: "Automation & Workflow Design",
      description: "We help organizations eliminate repetitive manual work by building intelligent workflows that connect their apps and tools — from CRMs to payment systems — for real-time, error-free operations.",
      icon: <Workflow className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "AI Chatbots & Virtual Assistants",
      description: "We design conversational AI systems that engage customers naturally — whether through WhatsApp, Telegram, or websites — enabling businesses to provide instant, round-the-clock support and sales automation.",
      icon: <Bot className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Predictive Analytics & Decision Intelligence",
      description: "We build data models that turn your company data into foresight — from sales forecasting to customer behavior insights — empowering leadership with actionable intelligence to make faster, smarter decisions.",
      icon: <LineChart className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Custom AI Integrations",
      description: "We integrate AI tools directly into your existing systems — CRMs, accounting software, ERPs, or marketing platforms — so that automation feels seamless, not disruptive.",
      icon: <Zap className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Data Infrastructure & Optimization",
      description: "We help businesses structure, clean, and centralize their data, creating reliable foundations for automation, analytics, and machine learning models.",
      icon: <Database className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "AI Strategy & Consultation",
      description: "For organizations beginning their AI journey, we offer strategy sessions to identify where automation delivers the highest ROI, helping you adopt AI with clarity and measurable impact.",
      icon: <Brain className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "M-Pesa & Mobile Money Automation",
      description: "Auto-reconciliation of M-Pesa transactions, statement generation, and accountant-ready exports — so your team stops spending hours on mobile banking records.",
      icon: <Banknote className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Smart Surveillance & Computer Vision",
      description: "AI analysis of CCTV and video feeds — vehicle counting, crowd monitoring, and anomaly detection — turning passive cameras into active business intelligence.",
      icon: <Eye className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Dead Leads Reactivation",
      description: "AI-timed WhatsApp and email sequences that re-engage cold prospects at the right moment — turning a dormant pipeline into closed deals.",
      icon: <RefreshCw className="w-8 h-8 text-[#E8722A]" />,
    },
    {
      title: "Social Media Content Automation",
      description: "AI drafts and schedules posts from a brief, tracks engagement, and surfaces insights — so your brand stays active without manual effort.",
      icon: <Share2 className="w-8 h-8 text-[#E8722A]" />,
    },
  ];

  return (
    <main className="min-h-screen bg-[#1A1210] text-[#F5EDE8]">
      {/* Hero */}
      <section className="relative py-24 bg-[#2D2018] border-b border-[#2D2018] text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8722A] opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-4">What We Do</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-[#F5EDE8] tracking-tight"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-[#A08070] max-w-3xl mx-auto"
          >
            We build the automations your operations team has been asking for — connected to M-Pesa, WhatsApp, your CRM, and whatever else runs your business.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#1A1210]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5EDE8] tracking-tight">
              How We Help
            </h2>
            <p className="text-lg text-[#A08070] max-w-3xl mx-auto">
              From strategy to deployment, Afrigentic delivers custom-built AI and automation solutions that simplify operations and accelerate growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative p-7 rounded-2xl bg-[#2D2018] border border-[#2D2018] hover:border-[#E8722A]/40 hover:shadow-[0_0_24px_rgba(232,114,42,0.08)] transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8722A]/30 to-transparent rounded-t-2xl" />
                <div className="w-14 h-14 mb-5 rounded-xl bg-[#E8722A]/10 border border-[#E8722A]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3 text-[#F5EDE8]">{service.title}</h3>
                <p className="text-[#A08070] text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2D2018] border-t border-[#2D2018] text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-[#F5EDE8] tracking-tight"
          >
            Let's Automate Your Business
          </motion.h2>
          <p className="text-[#A08070] mb-10 text-lg">
            Whether you're a startup or enterprise, Afrigentic helps you design and deploy AI systems that let you focus on what matters — people, innovation, and growth.
          </p>
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#E8722A] hover:bg-[#F08C4A] text-[#F5EDE8] font-semibold text-lg shadow-[0_0_20px_rgba(232,114,42,0.3)] hover:shadow-[0_0_32px_rgba(232,114,42,0.5)] transition-all duration-300 hover:scale-105"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
};

export default Services;

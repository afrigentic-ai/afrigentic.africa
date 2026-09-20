import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, ShoppingBag, Car, Stethoscope, Banknote, Megaphone, BarChart3, Layers, UserCheck } from "lucide-react";
import { EmailOptionsModal } from "../../../components/modals/EmailOptionsModal";
import { ContactFormModal } from "../../../components/modals/ContactFormModal";
import { CONTACT_EMAIL } from "../../../config/contacts";

const Solutions = () => {
  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);

  const industries = [
    {
      title: "Financial Services",
      description: "From microfinance institutions to fintech startups, Afrigentic helps financial providers automate routine operations, loan tracking, reconciliation, KYC, and transaction monitoring, using AI systems that reduce fraud and increase efficiency.",
      icon: <Banknote className="w-8 h-8 text-primary-strong" />,
      metric: "Saves 8 hrs/week on reconciliation",
      useCases: ["Automated payment reconciliation between banks and mobile money APIs", "Chatbots for customer onboarding and account support", "Predictive analytics for loan repayment forecasting"],
    },
    {
      title: "E-commerce & Retail",
      description: "We empower online and offline sellers to better understand their customers and automate sales workflows. From personalized WhatsApp marketing bots to inventory monitoring, Afrigentic creates AI systems that drive sales and retention.",
      icon: <ShoppingBag className="w-8 h-8 text-primary-strong" />,
      metric: "Recovers 25% of abandoned carts",
      useCases: ["WhatsApp bots for catalog browsing and product recommendations", "Automated feedback collection after purchase", "AI-powered sales dashboards with demand predictions"],
    },
    {
      title: "Transport & Logistics",
      description: "For fleet-based businesses and delivery services, Afrigentic builds automations that track activity, payments, and performance in real time, cutting down on manual oversight and missed updates.",
      icon: <Car className="w-8 h-8 text-primary-strong" />,
      metric: "12 hrs/week saved on manual tracking",
      useCases: ["Bolt & Uber API integrations for daily remittance tracking", "Attendance and accountability bots for drivers and dispatchers", "WhatsApp-based onboarding flows for new riders or partners"],
    },
    {
      title: "Healthcare",
      description: "We design data-driven automation for healthcare providers and clinics, reducing administrative load while keeping patient data secure. AI chatbots manage patient bookings, reminders, and follow-ups for better care continuity.",
      icon: <Stethoscope className="w-8 h-8 text-primary-strong" />,
      metric: "40% reduction in missed appointments",
      useCases: ["Appointment reminders via WhatsApp and SMS", "AI assistants that collect patient information pre-visit", "Data dashboards for patient outcomes and medication tracking"],
    },
    {
      title: "Education & Learning",
      description: "Afrigentic supports schools and edtech startups with automations that simplify registration, course delivery, and student engagement through conversational interfaces and analytics.",
      icon: <Layers className="w-8 h-8 text-primary-strong" />,
      metric: "Automates 60% of admin tasks",
      useCases: ["Automated enrollment and fee reminders", "AI-powered progress tracking dashboards for teachers", "Virtual tutors and chat-based student help desks"],
    },
    {
      title: "Marketing & Communications",
      description: "We build intelligent marketing automations that help brands personalize outreach, collect leads, and measure campaign performance across WhatsApp, social media, and email.",
      icon: <Megaphone className="w-8 h-8 text-primary-strong" />,
      metric: "30% improvement in lead response time",
      useCases: ["AI agents that qualify leads in real-time via WhatsApp", "Sentiment analysis for customer feedback and reviews", "Automated reports on engagement, reach, and conversions"],
    },
    {
      title: "Manufacturing & Supply Chain",
      description: "We help factories and distributors use AI to manage inventory, quality control, and logistics. Our solutions ensure timely production, reduced wastage, and improved delivery visibility.",
      icon: <BarChart3 className="w-8 h-8 text-primary-strong" />,
      metric: "Reduces stock-outs by 35%",
      useCases: ["Predictive maintenance for machinery", "Inventory level alerts and reorder automations", "AI analytics for supply-demand forecasting"],
    },
    {
      title: "Public Sector & NGOs",
      description: "Afrigentic collaborates with government agencies and nonprofits to digitize workflows and leverage AI for citizen engagement, data reporting, and social impact measurement.",
      icon: <Building2 className="w-8 h-8 text-primary-strong" />,
      metric: "3x faster beneficiary reporting",
      useCases: ["Chatbots for citizen feedback collection", "Automated beneficiary data verification", "Impact dashboards for policy tracking"],
    },
    {
      title: "Personal Productivity & Executive Reporting",
      description: "For founders and executives drowning in weekly reports, Afrigentic builds automated dashboards that compile data from multiple sources and deliver ready-to-share summaries, freeing up Friday afternoons.",
      icon: <UserCheck className="w-8 h-8 text-primary-strong" />,
      metric: "Saves 4 hrs/week on reporting",
      useCases: ["Automated weekly/monthly business reports", "AI-compiled performance dashboards", "Voice or WhatsApp-triggered report generation"],
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative py-24 bg-card border-b border-border text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">By Industry</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight"
          >
            Industries We Serve
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Afrigentic has deployed automations for transport companies, apparel brands, car washes, and insurance firms. Here's what that looks like by sector.
          </motion.p>
        </div>
      </section>

      {/* Industry Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
              Industry-Focused AI Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Every industry faces unique challenges, Afrigentic's approach is to design flexible, human-centered AI systems that deliver measurable business value across sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative p-7 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-[0_0_24px_rgba(252,106,59,0.08)] transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent rounded-t-2xl" />
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    {industry.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{industry.title}</h3>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary-strong text-xs font-mono tracking-wide">
                      {industry.metric}
                    </span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{industry.description}</p>
                <ul className="space-y-1.5">
                  {industry.useCases.map((useCase, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground/70 text-xs">
                      <span className="text-primary-strong mt-0.5">›</span>
                      {useCase}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card border-t border-border text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-foreground tracking-tight"
          >
            Ready to Bring AI Into Your Operations?
          </motion.h2>
          <p className="text-muted-foreground mb-10 text-lg">
            Let's explore how Afrigentic can tailor automation and data intelligence to your business, from the first strategy call to a live deployment.
          </p>
          <button
            onClick={() => setEmailOptionsOpen(true)}
            className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-primary hover:bg-brand-orange-light text-foreground font-semibold text-lg shadow-[0_0_20px_rgba(252,106,59,0.3)] hover:shadow-[0_0_32px_rgba(252,106,59,0.5)] transition-all duration-300 hover:scale-105"
          >
            Talk to an AI Consultant
          </button>
        </div>
      </section>

      <EmailOptionsModal
        isOpen={emailOptionsOpen}
        onClose={() => setEmailOptionsOpen(false)}
        onOpenEmailApp={() => { window.location.href = `mailto:${CONTACT_EMAIL}`; setEmailOptionsOpen(false); }}
        onWriteOnSite={() => { setEmailOptionsOpen(false); setContactFormOpen(true); }}
      />
      <ContactFormModal isOpen={contactFormOpen} onClose={() => setContactFormOpen(false)} />
    </main>
  );
};

export default Solutions;

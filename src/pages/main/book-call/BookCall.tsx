import { motion } from "framer-motion";
import { PhoneCall, MessageSquare, Calendar, Clock, ArrowRight } from "lucide-react";
import { CONTACT_PHONE } from "../../../config/contacts";

const BookCall = () => {
  return (
    <main className="min-h-screen bg-[#1A1210] text-[#F5EDE8]">
      {/* Hero */}
      <section className="relative py-24 bg-[#2D2018] border-b border-[#2D2018] text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8722A] opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">Let's Talk</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-[#F5EDE8] tracking-tight"
          >
            Book a Call with Afrigentic
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-[#A08070] max-w-3xl mx-auto"
          >
            Have a business challenge that could use automation or AI? Let's talk. Our team will help you identify the right solution for your goals — fast, simple, and tailored to your workflow.
          </motion.p>
        </div>
      </section>

      {/* Why Book */}
      <section className="py-20 bg-[#1A1210]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5EDE8] tracking-tight">
              Why Book a Call?
            </h2>
            <p className="text-[#A08070] text-lg max-w-3xl mx-auto">
              Every conversation starts with understanding. We'll explore your pain points and show you practical AI and automation tools that can transform how your business operates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <PhoneCall className="w-8 h-8 text-[#E8722A]" />,
                title: "Personal Consultation",
                text: "Speak directly with an Afrigentic expert about your business needs. No jargon, just actionable advice.",
              },
              {
                icon: <MessageSquare className="w-8 h-8 text-[#E8722A]" />,
                title: "Tailored Recommendations",
                text: "Discover automations and AI workflows specific to your challenges — from customer engagement to data management.",
              },
              {
                icon: <Calendar className="w-8 h-8 text-[#E8722A]" />,
                title: "Flexible Scheduling",
                text: "Choose a time that works for you. Our consultations are conducted online via WhatsApp or Google Meet.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-[#2D2018] border border-[#2D2018] rounded-2xl hover:border-[#E8722A]/40 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#E8722A]/10 border border-[#E8722A]/20 flex items-center justify-center mb-5">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[#F5EDE8]">{card.title}</h3>
                <p className="text-[#A08070] text-sm leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#2D2018] border-t border-[#2D2018] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6"
        >
          <Clock className="w-12 h-12 mx-auto text-[#E8722A] mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#F5EDE8] tracking-tight">
            Let's Get Started
          </h2>
          <p className="text-[#A08070] mb-10 text-lg">
            Your next step toward smarter business systems starts here. Schedule your call today and experience how Afrigentic can transform your operations.
          </p>
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-[#E8722A] hover:bg-[#F08C4A] text-[#F5EDE8] font-semibold text-lg shadow-[0_0_20px_rgba(232,114,42,0.3)] hover:shadow-[0_0_32px_rgba(232,114,42,0.5)] transition-all duration-300 hover:scale-105"
          >
            Book a Call Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </motion.div>
      </section>
    </main>
  );
};

export default BookCall;

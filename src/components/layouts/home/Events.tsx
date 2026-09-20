import { ArrowRight, Cpu, Bot, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Skeleton } from "../Skeleton";
import { EmailOptionsModal } from "../../modals/EmailOptionsModal";
import { ContactFormModal } from "../../modals/ContactFormModal";
import { CONTACT_EMAIL } from "../../../config/contacts";

const fallbackService = {
  id: "featured-service",
  title: "Custom AI Solutions for African Businesses",
  description:
    "We design and deploy tailored AI automations for enterprises, from client communication to financial tracking and smart decision support systems.",
  category: "AI Consulting",
  imageUrl:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format",
};

const Events = () => {
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="flex flex-col py-16 px-6 md:px-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12">
          <motion.p
            className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            What We Build
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Services
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Explore how Afrigentic helps businesses unlock efficiency through practical, scalable, and locally relevant AI automation.
          </motion.p>
        </div>

        {/* Featured Service Card */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
            <div className="lg:col-span-3 h-64 lg:h-[400px] overflow-hidden rounded-2xl">
              <Skeleton height="100%" width="100%" />
            </div>
            <div className="lg:col-span-2 flex flex-col justify-between p-6 space-y-4">
              <Skeleton variant="text" width="30%" className="mb-4" />
              <Skeleton variant="text" width="80%" height="32px" className="mb-3" />
              <Skeleton variant="text" width="100%" height="80px" className="mb-6" />
            </div>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="lg:col-span-3 h-64 lg:h-auto overflow-hidden rounded-2xl border border-border">
              <img
                src={fallbackService.imageUrl}
                alt={fallbackService.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="lg:col-span-2 flex flex-col justify-between p-7 bg-card rounded-2xl border border-border">
              <div>
                <div className="inline-block bg-primary/10 border border-primary/20 text-primary-strong px-4 py-1 rounded-full text-xs font-mono tracking-widest uppercase mb-5">
                  {fallbackService.category}
                </div>
                <h3 className="text-2xl md:text-3xl mb-3 text-foreground font-bold tracking-tight">
                  {fallbackService.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {fallbackService.description}
                </p>
                <div className="grid grid-cols-1 gap-3 mb-6 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-primary-strong" />
                    <span className="text-sm">Automated Client Communication</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary-strong" />
                    <span className="text-sm">Smart Bookkeeping & Payment Tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-primary-strong" />
                    <span className="text-sm">Custom AI Integrations & Advisory</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-border">
                <Link to="/services" className="inline-flex items-center gap-2 text-primary-strong font-medium hover:text-brand-orange-light transition-colors text-sm">
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => setEmailOptionsOpen(true)}
                  className="inline-flex items-center justify-center bg-primary hover:bg-brand-orange-light text-foreground font-semibold py-2 px-6 rounded-full transition-all duration-200 text-sm"
                >
                  Talk to Us
                </button>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-primary/40 text-primary-strong font-semibold py-2.5 px-6 rounded-full text-base hover:bg-primary hover:text-foreground transition-all duration-200 hover:scale-105"
          >
            Explore All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>

      <EmailOptionsModal
        isOpen={emailOptionsOpen}
        onClose={() => setEmailOptionsOpen(false)}
        onOpenEmailApp={() => { window.location.href = `mailto:${CONTACT_EMAIL}`; setEmailOptionsOpen(false); }}
        onWriteOnSite={() => { setEmailOptionsOpen(false); setContactFormOpen(true); }}
      />
      <ContactFormModal isOpen={contactFormOpen} onClose={() => setContactFormOpen(false)} />
    </section>
  );
};

export default Events;

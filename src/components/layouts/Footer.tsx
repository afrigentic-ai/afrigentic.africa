import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../../config/contacts";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = () => {
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 2000);
  };

  return (
    <footer className="relative overflow-hidden bg-[#1A1210] text-[#F5EDE8] border-t border-[#2D2018]">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#E8722A]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#E8722A]/4 blur-[180px]" />
      </div>

      <div className="relative container mx-auto px-6 py-20">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row justify-between items-center gap-12 mb-16"
        >
          <Link to="/" className="flex items-center gap-3 group transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 64 72" fill="none" className="h-10 w-auto flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
              <polygon points="32,4 38,7.5 38,14.5 32,18 26,14.5 26,7.5" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.55"/>
              <polygon points="45,11.5 51,15 51,22 45,25.5 39,22 39,15" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.45"/>
              <polygon points="19,11.5 25,15 25,22 19,25.5 13,22 13,15" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.45"/>
              <polygon points="45,33 51,36.5 51,43.5 45,47 39,43.5 39,36.5" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.35"/>
              <polygon points="19,33 25,36.5 25,43.5 19,47 13,43.5 13,36.5" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.35"/>
              <polygon points="32,40.5 38,44 38,51 32,54.5 26,51 26,44" fill="none" stroke="#E8722A" strokeWidth="1" opacity="0.25"/>
              <polygon points="32,18 42,23.8 42,35.5 32,41.3 22,35.5 22,23.8" fill="#E8722A" opacity="0.22" stroke="#E8722A" strokeWidth="2"/>
              <line x1="32" y1="27" x2="32" y2="18" stroke="#E8722A" strokeWidth="1.2"/>
              <line x1="36.8" y1="24.8" x2="42" y2="21" stroke="#E8722A" strokeWidth="1"/>
              <line x1="27.2" y1="24.8" x2="22" y2="21" stroke="#E8722A" strokeWidth="1"/>
              <line x1="36.8" y1="33" x2="42" y2="36.5" stroke="#E8722A" strokeWidth="1" opacity="0.6"/>
              <line x1="27.2" y1="33" x2="22" y2="36.5" stroke="#E8722A" strokeWidth="1" opacity="0.6"/>
              <circle cx="32" cy="29" r="6" fill="#E8722A" opacity="0.15"/>
              <circle cx="32" cy="29" r="4.5" fill="#E8722A"/>
              <circle cx="32" cy="29" r="2" fill="#1A1210"/>
            </svg>
            <span className="text-xl font-extrabold tracking-tight leading-none">
              <span className="text-[#F5EDE8]">Afri</span><span className="text-[#E8722A]">gentic</span>
            </span>
          </Link>

          <p className="max-w-lg text-center lg:text-right text-[#A08070] leading-relaxed">
            We build AI agents that work for African businesses — automating operations, reclaiming time, and driving measurable growth.
          </p>
        </motion.div>

        {/* Grid section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Links */}
          <div>
            <h3 className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">
              Explore
            </h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/solutions">Solutions</FooterLink>
              <FooterLink to="/case-studies">Case Studies</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/book-call">Book a Call</FooterLink>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">
              Connect
            </h3>
            <div className="flex gap-4 mb-6">
              <SocialLink
                href={`mailto:${CONTACT_EMAIL}`}
                icon={<Mail size={18} />}
                label="Email"
              />
              <SocialLink
                href={`tel:${CONTACT_PHONE}`}
                icon={<Phone size={18} />}
                label="Phone"
              />
            </div>
            <p className="text-[#A08070] text-sm leading-relaxed">
              Nairobi, Kenya — building Africa's agent layer.
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">
              Newsletter
            </h3>
            <p className="text-[#A08070] mb-4 text-sm">
              Get the latest on AI automation and African business insights.
            </p>
            <div className="flex items-center bg-[#2D2018] border border-[#2D2018] rounded-xl overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent flex-1 px-4 py-3 text-[#F5EDE8] placeholder-[#5C4A3C] text-sm focus:outline-none"
              />
              <button
                onClick={handleNewsletterSubmit}
                className={`px-4 py-3 transition-all duration-300 flex items-center justify-center ${
                  newsletterSuccess
                    ? 'bg-[#2DB87A]'
                    : 'bg-[#E8722A] hover:bg-[#F08C4A]'
                }`}
              >
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2D2018] my-10" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#5C4A3C] tracking-wide">
          <p>© {currentYear} Afrigentic. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/policy" className="text-[#A08070] hover:text-[#F5EDE8] transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="text-[#A08070] hover:text-[#F5EDE8] transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

const FooterLink = ({ to, children, className = "" }: FooterLinkProps) => (
  <li>
    <Link
      to={to}
      className={`text-[#A08070] hover:text-[#F5EDE8] text-sm transition-colors duration-200 ${className}`}
    >
      {children}
    </Link>
  </li>
);

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

const SocialLink = ({ href, icon, label }: SocialLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-2.5 rounded-full bg-[#2D2018] border border-[#2D2018] text-[#A08070] hover:bg-[#E8722A] hover:text-[#F5EDE8] hover:border-[#E8722A] transition-all duration-300"
  >
    {icon}
  </a>
);

export default Footer;

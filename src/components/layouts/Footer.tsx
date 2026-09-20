import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY} from "../../config/contacts";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = () => {
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 2000);
  };

  return (
    <footer className="relative overflow-hidden bg-[#101010] text-[#FFFFFF] border-t border-[#1F1F1F]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#FC6A3B]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#FC6A3B]/[0.04] blur-[180px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 mb-14">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center mb-5">
              <img src="/brand/afrigentic-logo-web.png" alt="Afrigentic" className="h-[26px] w-auto block" />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#8A8A8A] max-w-[300px] mb-5">
              AI agents that work for African businesses. Automation built on the tools you already use.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-[#1F1F1F] rounded-[10px]">
              <span className="font-mono text-[10px] tracking-[1.5px] uppercase text-[#6A6A6A]">Partner</span>
              <img src="/brand/lua-logo-web.png" alt="Lua AI" className="h-[18px] w-auto" />
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#6A6A6A] mb-5">Company</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/case-studies">Case Studies</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#6A6A6A] mb-5">Solutions</h3>
            <ul className="space-y-3">
              <FooterLink to="/services">Bookkeeping</FooterLink>
              <FooterLink to="/services">Customer Agents</FooterLink>
              <FooterLink to="/services">Workflow Automation</FooterLink>
              <FooterLink to="/tools">ROI Calculator</FooterLink>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#6A6A6A] mb-5">Contact</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 text-[#9A9A9A] hover:text-[#FFFFFF] text-sm transition-colors font-mono">
                  <Phone size={14} /> {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-[#9A9A9A] hover:text-[#FFFFFF] text-sm transition-colors">
                  <Mail size={14} /> {CONTACT_EMAIL}
                </a>
              </li>
              <li className="text-[#8A8A8A] text-sm">Nairobi, Kenya</li>
            </ul>
            <div className="flex items-center bg-[#171717] border border-[#1F1F1F] rounded-xl overflow-hidden">
              <input
                type="email"
                placeholder="Newsletter email"
                className="bg-transparent flex-1 px-4 py-3 text-[#FFFFFF] placeholder-[#6A6A6A] text-sm focus:outline-none"
              />
              <button
                onClick={handleNewsletterSubmit}
                className={`px-4 py-3 transition-all duration-300 flex items-center justify-center ${
                  newsletterSuccess ? "bg-[#2DD4BF]" : "bg-[#FC6A3B] hover:bg-[#FD8B66]"
                }`}
                aria-label="Subscribe"
              >
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1F1F1F] pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#6A6A6A] tracking-wide">
          <p>© {currentYear} Digital Autonomous Teams and Employees (trading as Afrigentic). All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/policy" className="text-[#9A9A9A] hover:text-[#FFFFFF] transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="text-[#9A9A9A] hover:text-[#FFFFFF] transition-colors duration-200">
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
}

const FooterLink = ({ to, children }: FooterLinkProps) => (
  <li>
    <Link to={to} className="text-[#9A9A9A] hover:text-[#FFFFFF] text-sm transition-colors duration-200">
      {children}
    </Link>
  </li>
);

export default Footer;

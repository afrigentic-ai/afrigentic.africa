import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../../config/contacts";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = () => {
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 2000);
  };

  return (
    <footer className="relative overflow-hidden bg-[#0E0A08] text-[#F5EDE8] border-t border-[#2D2018]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#E8722A]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#E8722A]/[0.04] blur-[180px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 mb-14">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center bg-[#F5EDE8] rounded-[9px] px-3 py-2 mb-5">
              <img src="/brand/afrigentic-logo-web.png" alt="Afrigentic" className="h-[26px] w-auto block" />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#8A7060] max-w-[300px] mb-5">
              AI agents that work for African businesses. Automation built on the tools you already use.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-[#2D2018] rounded-[10px]">
              <span className="font-mono text-[10px] tracking-[1.5px] uppercase text-[#5C4A3C]">Partner</span>
              <img src="/brand/lua-logo-web.png" alt="Lua AI" className="h-[18px] w-auto" />
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#5C4A3C] mb-5">Company</h3>
            <ul className="space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/case-studies">Case Studies</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#5C4A3C] mb-5">Solutions</h3>
            <ul className="space-y-3">
              <FooterLink to="/solutions">Bookkeeping</FooterLink>
              <FooterLink to="/solutions">Customer Agents</FooterLink>
              <FooterLink to="/solutions">Workflow Automation</FooterLink>
              <FooterLink to="/tools">ROI Calculator</FooterLink>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-mono text-xs tracking-[1.5px] uppercase text-[#5C4A3C] mb-5">Contact</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 text-[#A08070] hover:text-[#F5EDE8] text-sm transition-colors font-mono">
                  <Phone size={14} /> +254 142 770 249
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-[#A08070] hover:text-[#F5EDE8] text-sm transition-colors">
                  <Mail size={14} /> {CONTACT_EMAIL}
                </a>
              </li>
              <li className="text-[#8A7060] text-sm">Nairobi, Kenya</li>
            </ul>
            <div className="flex items-center bg-[#1A1210] border border-[#2D2018] rounded-xl overflow-hidden">
              <input
                type="email"
                placeholder="Newsletter email"
                className="bg-transparent flex-1 px-4 py-3 text-[#F5EDE8] placeholder-[#5C4A3C] text-sm focus:outline-none"
              />
              <button
                onClick={handleNewsletterSubmit}
                className={`px-4 py-3 transition-all duration-300 flex items-center justify-center ${
                  newsletterSuccess ? "bg-[#2DB87A]" : "bg-[#E8722A] hover:bg-[#F08C4A]"
                }`}
                aria-label="Subscribe"
              >
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2D2018] pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#5C4A3C] tracking-wide">
          <p>© {currentYear} Digital Autonomous Teams and Employees (trading as Afrigentic). All rights reserved.</p>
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
}

const FooterLink = ({ to, children }: FooterLinkProps) => (
  <li>
    <Link to={to} className="text-[#A08070] hover:text-[#F5EDE8] text-sm transition-colors duration-200">
      {children}
    </Link>
  </li>
);

export default Footer;

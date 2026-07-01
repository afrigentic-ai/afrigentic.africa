import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#1A1210]/92 backdrop-blur-md border-b border-[#2D2018] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Inline SVG mark — ensures brand orange renders on dark bg */}
          <svg viewBox="0 0 64 72" fill="none" className="h-14 w-auto flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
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
          <span className="text-2xl font-extrabold tracking-tight leading-none">
            <span className="text-[#F5EDE8]">Afri</span><span className="text-[#E8722A]">gentic</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/services" scrolled={isScrolled}>Services</NavLink>
          <NavLink to="/solutions" scrolled={isScrolled}>Solutions</NavLink>
          <NavLink to="/case-studies" scrolled={isScrolled}>Case Studies</NavLink>
          <NavLink to="/about" scrolled={isScrolled}>About</NavLink>
          <NavLink to="/blog" scrolled={isScrolled}>Blog</NavLink>
          <NavLink to="/tools" scrolled={isScrolled}>Tools</NavLink>

          <Link
            to="/book-call"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8722A]/60 text-[#E8722A] text-sm font-semibold hover:bg-[#E8722A] hover:text-[#F5EDE8] hover:border-[#E8722A] hover:shadow-[0_0_20px_rgba(232,114,42,0.4)] transition-all duration-300"
          >
            <Phone size={13} />
            Book a Call
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white/80 p-2 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1A1210]/98 backdrop-blur-md border-t border-[#2D2018] py-6 shadow-xl">
          <div className="flex flex-col gap-5 px-8">
            <MobileNavLink to="/services">Services</MobileNavLink>
            <MobileNavLink to="/solutions">Solutions</MobileNavLink>
            <MobileNavLink to="/case-studies">Case Studies</MobileNavLink>
            <MobileNavLink to="/about">About</MobileNavLink>
            <MobileNavLink to="/blog">Blog</MobileNavLink>
            <MobileNavLink to="/tools">Tools</MobileNavLink>
            <Link
              to="/book-call"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E8722A]/60 text-[#E8722A] text-sm font-semibold w-fit hover:bg-[#E8722A] hover:text-[#F5EDE8] transition-all duration-300"
            >
              <Phone size={13} />
              Book a Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

/* ── Desktop NavLink ── */
interface NavLinkProps {
  to: string;
  scrolled: boolean;
  children: React.ReactNode;
}

const NavLink = ({ to, children }: NavLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`relative text-sm font-medium tracking-wide transition-colors duration-200 ${
        isActive ? "text-[#E8722A]" : "text-[#A08070] hover:text-[#F5EDE8]"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute left-0 -bottom-1 w-full h-px bg-[#E8722A] rounded-full" />
      )}
    </Link>
  );
};

/* ── Mobile NavLink ── */
interface MobileNavLinkProps {
  to: string;
  children: React.ReactNode;
}

const MobileNavLink = ({ to, children }: MobileNavLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
        isActive ? "text-[#E8722A]" : "text-[#A08070] hover:text-[#F5EDE8]"
      }`}
    >
      {children}
    </Link>
  );
};

export default Header;

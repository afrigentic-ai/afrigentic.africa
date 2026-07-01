import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/tools", label: "Tools" },
];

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
          ? "bg-[#0E0A08]/85 backdrop-blur-md border-b border-[#2D2018] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* Logo — full-colour mark sits on a cream chip so it reads on the dark theme */}
        <Link to="/" className="flex items-center group">
          <span className="inline-flex items-center bg-[#F5EDE8] rounded-[9px] px-3 py-[7px] transition-transform duration-300 group-hover:scale-[1.03]">
            <img
              src="/brand/afrigentic-logo-web.png"
              alt="Afrigentic"
              className="h-[26px] w-auto block"
            />
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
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
          className="md:hidden text-[#F5EDE8]/80 p-2 hover:text-[#F5EDE8] transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0E0A08]/98 backdrop-blur-md border-t border-[#2D2018] py-6 shadow-xl">
          <div className="flex flex-col gap-5 px-8">
            {NAV.map((item) => (
              <MobileNavLink key={item.to} to={item.to}>
                {item.label}
              </MobileNavLink>
            ))}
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

interface NavLinkProps {
  to: string;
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

const MobileNavLink = ({ to, children }: NavLinkProps) => {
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

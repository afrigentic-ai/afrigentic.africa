import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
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
          ? "bg-[#101010]/85 backdrop-blur-md border-b border-[#1F1F1F] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* The wordmark is drawn for a neutral near-black ground, which is now the
            page background, so it sits directly on the header with no chip. */}
        <Link to="/" className="flex items-center group">
          <img
            src="/brand/afrigentic-logo-web.png"
            alt="Afrigentic"
            className="h-[26px] w-auto block transition-transform duration-300 group-hover:scale-[1.03]"
          />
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
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#FC6A3B]/60 text-[#FC6A3B] text-sm font-semibold hover:bg-[#FC6A3B] hover:text-[#FFFFFF] hover:border-[#FC6A3B] hover:shadow-[0_0_20px_rgba(252, 106, 59,0.4)] transition-all duration-300"
          >
            <Phone size={13} />
            Book a Call
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#FFFFFF]/80 p-2 hover:text-[#FFFFFF] transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#101010]/98 backdrop-blur-md border-t border-[#1F1F1F] py-6 shadow-xl">
          <div className="flex flex-col gap-5 px-8">
            {NAV.map((item) => (
              <MobileNavLink key={item.to} to={item.to}>
                {item.label}
              </MobileNavLink>
            ))}
            <Link
              to="/book-call"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FC6A3B]/60 text-[#FC6A3B] text-sm font-semibold w-fit hover:bg-[#FC6A3B] hover:text-[#FFFFFF] transition-all duration-300"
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
        isActive ? "text-[#FC6A3B]" : "text-[#9A9A9A] hover:text-[#FFFFFF]"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute left-0 -bottom-1 w-full h-px bg-[#FC6A3B] rounded-full" />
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
        isActive ? "text-[#FC6A3B]" : "text-[#9A9A9A] hover:text-[#FFFFFF]"
      }`}
    >
      {children}
    </Link>
  );
};

export default Header;

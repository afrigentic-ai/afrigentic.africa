import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  // { to: "/tools", label: "Tools" },
];

const Header = () => {
  const { theme, setTheme } = useTheme();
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
          ? "bg-muted/85 backdrop-blur-md border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* The wordmark is drawn for a neutral near-black ground, which is now the
            page background, so it sits directly on the header with no chip. */}
        <Link to="/" className="flex items-center group">
          <img
            src={theme === "dark" ? "/brand/afrigentic-logo-web.png" : "/brand/afrigentic-logo-web-light.png"}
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
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link
            to="/book-call"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/60 text-primary-strong text-sm font-semibold hover:bg-primary hover:text-foreground hover:border-primary hover:shadow-[0_0_20px_rgba(252,106,59,0.4)] transition-all duration-300"
          >
            <Phone size={13} />
            Book a Call
          </Link>
        </nav>

        {/* Mobile: theme toggle sits outside the menu so it is always reachable */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-foreground/80 p-2 hover:text-foreground transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-muted/98 backdrop-blur-md border-t border-border py-6 shadow-xl">
          <div className="flex flex-col gap-5 px-8">
            {NAV.map((item) => (
              <MobileNavLink key={item.to} to={item.to}>
                {item.label}
              </MobileNavLink>
            ))}
            <Link
              to="/book-call"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/60 text-primary-strong text-sm font-semibold w-fit hover:bg-primary hover:text-foreground transition-all duration-300"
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
        isActive ? "text-primary-strong" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute left-0 -bottom-1 w-full h-px bg-primary rounded-full" />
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
        isActive ? "text-primary-strong" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
};

export default Header;

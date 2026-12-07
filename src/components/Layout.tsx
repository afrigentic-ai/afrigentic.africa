import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CONTACT_PHONE_DISPLAY, CONTACT_EMAIL, MAILTO, WHATSAPP_URL } from '@/config/contacts';
import { prefersReducedMotion } from '@/lib/motion';
import { scrollToTarget, startLenis, stopLenis } from './smoothScroll';

const NAV = [
  { to: '/iris', label: 'I.R.I.S' },
  { to: '/agentx', label: 'AgentX' },
  { to: '/odoo', label: 'Odoo on your WhatsApp' },
  { to: '/agents-in-use', label: 'Agents in use' },
];

function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`top${stuck ? ' is-stuck' : ''}`} id="top">
      <div className="wrap top__in">
        <Link className="brand" to="/" aria-label="Afrigentic, home">
          <img className="brand__mark" src="/brand/a-mark.svg" alt="Afrigentic" width="92" height="72" />
        </Link>
        <nav className={`nav${open ? ' is-open' : ''}`} id="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'is-current' : undefined)}>
              {n.label}
            </NavLink>
          ))}
          <Link className="nav__cta" to="/book-call">Book a call</Link>
        </nav>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <Link className="btn btn--ink btn--small" to="/book-call">Book a call</Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div>
            <img src="/brand/afrigentic-logo-web-light.png" alt="Afrigentic" width="590" height="100" loading="lazy" />
            <p>AI that sees and runs African businesses. Nairobi, Kenya.</p>
          </div>
          <ul aria-label="Products">
            <li><Link to="/iris">I.R.I.S</Link></li>
            <li><Link to="/agentx">AgentX</Link></li>
            <li><Link to="/odoo">Odoo on your WhatsApp</Link></li>
            <li><Link to="/agents-in-use">Agents in use</Link></li>
          </ul>
          <ul aria-label="Company">
            <li><Link to="/book-call">Book a call</Link></li>
            <li><Link to="/policy">Privacy</Link></li>
            <li><Link to="/terms-and-conditions">Terms</Link></li>
          </ul>
          <ul aria-label="Contact">
            <li><a href={MAILTO}>{CONTACT_EMAIL}</a></li>
            <li><a href={WHATSAPP_URL}>{CONTACT_PHONE_DISPLAY}</a></li>
          </ul>
        </div>
        <div className="foot__credits">
          <span>Road and city footage: Trip Is Life KE and DYAN KOLA (YouTube). Annotations, counts and blurring by Afrigentic I.R.I.S.</span>
          <span>© {new Date().getFullYear()} Afrigentic</span>
        </div>
      </div>
    </footer>
  );
}

/** Smooth scrolling, scroll-to-top on navigation, and same-page anchor links with a header offset. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    startLenis();
    return () => stopLenis();
  }, []);

  useEffect(() => {
    if (hash) {
      // wait a frame so the new page has rendered
      const id = hash.slice(1);
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) scrollToTarget(el, true);
      }, 60);
      return () => window.clearTimeout(t);
    }
    scrollToTarget(0, true);
  }, [pathname, hash]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href')!;
      if (id === '#') return;
      const el = id === '#top' ? null : document.querySelector<HTMLElement>(id);
      if (id !== '#top' && !el) return;
      e.preventDefault();
      scrollToTarget(el ?? 0);
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

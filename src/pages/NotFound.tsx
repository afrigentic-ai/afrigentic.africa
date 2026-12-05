import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist. Go to the Afrigentic home page, I.R.I.S, or book a call.');
  return (
    <section className="section nf" aria-labelledby="nf-h">
      <div className="wrap nf__in">
        <h1 id="nf-h">Page not found.</h1>
        <p className="lead">The link may be old, or the address mistyped. Try one of these instead.</p>
        <ul className="nf__links">
          <li><Link className="link" to="/">Home</Link></li>
          <li><Link className="link" to="/iris">I.R.I.S</Link></li>
          <li><Link className="link" to="/book-call">Book a call</Link></li>
        </ul>
      </div>
    </section>
  );
}

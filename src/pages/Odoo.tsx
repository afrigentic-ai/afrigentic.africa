import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { FinalCta, TrustTerms } from '@/components/blocks';
import { OdooChat, OdooClients } from '@/components/products';

const READS = [
  'Stock levels',
  'Sales by day, branch or product',
  'Who owes you, and how much',
  'Supplier orders that are late',
  'Expenses',
];

const WRITES = [
  'Confirm a purchase order',
  'Record an expense',
  'Update a stock count',
];

const STEPS: [string, string][] = [
  ['You ask in plain words', 'On WhatsApp, the way you would ask your accountant or store manager.'],
  ['The agent reads your Odoo', 'It looks up the answer in your own Odoo and replies in the chat.'],
  ['A change is shown first', 'If you ask for a change, it shows exactly what it will write.'],
  ['Nothing is written until you reply Yes', 'Reply Yes and it writes the change. Anything else, and Odoo stays as it was.'],
];

export default function Odoo() {
  usePageMeta('Odoo on your WhatsApp', 'Ask about stock, sales, debtors, supplier orders and expenses on WhatsApp. The agent reads your Odoo freely and changes nothing until you reply Yes.');
  return (
    <>
      <section className="hero" aria-labelledby="od-h">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 id="od-h">The answers Odoo holds, in a chat.</h1>
            <p className="lead">Odoo on your WhatsApp. Ask about stock, sales, debtors, supplier orders and expenses. The agent reads freely and changes nothing until you reply Yes.</p>
            <div className="hero__actions">
              <Link className="btn btn--marker" to="/book-call">Book a call</Link>
              <a className="link" href="#how">See how it works</a>
            </div>
          </div>
          <div className="px-visual"><OdooChat /></div>
        </div>
      </section>

      <section className="section px-first" aria-labelledby="rw-h">
        <div className="wrap">
          <h2 className="px-head" id="rw-h">It reads freely. It writes only after your Yes.</h2>
          <div className="od-rw">
            <div className="od-rw__col">
              <h3>Read</h3>
              <p className="od-rw__note">Ask any time. Reading changes nothing.</p>
              <ul>{READS.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className="od-rw__col od-rw__col--write">
              <h3>Write, after your Yes</h3>
              <p className="od-rw__note">Each change is shown to you first, then waits for your Yes.</p>
              <ul>{WRITES.map((w) => <li key={w}>{w}</li>)}</ul>
              <p className="od-rw__yes" aria-hidden="true">Should I proceed? Reply <b>Yes</b> to confirm.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section px-alt" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 className="px-head" id="how-h">How it works</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
          <div className="od-partner">
            <h3>Built with Blackpaw Innovations, our Odoo partner.</h3>
            <OdooClients partner={false} />
          </div>
        </div>
      </section>

      <TrustTerms variant="books" />
      <FinalCta title="Tell us what you want answered from Odoo." />
    </>
  );
}

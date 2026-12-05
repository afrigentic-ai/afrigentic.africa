import { usePageMeta } from '@/lib/usePageMeta';
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY, MAILTO, WHATSAPP_URL } from '@/config/contacts';

const REASONS: [string, string][] = [
  ['Speak to our team directly', 'Talk through your business with someone from Afrigentic. No jargon, just practical advice.'],
  ['Ideas for your business', 'We suggest agents and automations for the problems you actually have, from customer messages to keeping your data in order.'],
  ['At a time that suits you', 'Pick a time that works for you. Calls run online, on WhatsApp or Google Meet.'],
];

export default function BookCall() {
  usePageMeta(
    'Book a call',
    'Book a 30-minute call with Afrigentic. No obligation: you leave with a clear yes or no on whether we can build it, and what it costs.',
  );
  return (
    <>
      <section className="bk" aria-labelledby="bk-h">
        <div className="wrap bk__in">
          <h1 id="bk-h">Book a <span className="nowrap">30-minute</span> call.</h1>
          <p className="lead">No obligation. You leave with a clear yes or no on whether we can build it, and what it costs.</p>
          <div className="bk__actions">
            <a className="btn btn--marker" href={`tel:${CONTACT_PHONE}`}>Book a call now</a>
            <a className="btn btn--ink" href={MAILTO}>Email us</a>
          </div>
          <a className="bk__wa" href={WHATSAPP_URL}>or WhatsApp {CONTACT_PHONE_DISPLAY}</a>
        </div>
      </section>

      <section className="section bk-why" aria-labelledby="bk-why-h">
        <div className="wrap">
          <div className="bk-why__head">
            <h2 id="bk-why-h">Why book a call?</h2>
            <p className="body">We start with how your business runs today, find where time or money is lost, and show you practical AI and automation that can help.</p>
          </div>
          <ol className="steps bk-why__list">
            {REASONS.map(([t, d], i) => (
              <li key={t}>
                <span className="n">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

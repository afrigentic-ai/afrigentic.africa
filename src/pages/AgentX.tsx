import { AGENTX_APP_URL } from '@/config/contacts';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { ChatLoop, FinalCta } from '@/components/blocks';
import { Ticks } from '@/components/Icons';
import { AGENTX_IMPACT, AGENTX_WHAT_HAPPENS, StallScene } from '@/components/products';

const DOES: [string, string][] = [
  ['Records every payment', 'Each M-Pesa Till and Paybill payment goes into your books the moment it lands. Automated accounting, with nothing written in a book.'],
  ['Reads your M-Pesa statements', 'Older payments and statements go into the same books.'],
  ['Tracks who owes you', 'Tell it who took goods on credit. It keeps each debt until it is paid, and reminds you who still owes.'],
  ['Daily and weekly summaries', 'What came in today or this week, as a short message on WhatsApp.'],
  ['Cash sales included', 'Type in a cash sale and it joins the M-Pesa payments in the same totals.'],
  ['English or Kiswahili', 'Ask the way you normally would. AgentX answers in the same language.'],
];

const HOW: [string, ReactNode][] = [
  ['You send', '"What did we make today?"'],
  ['What happens', AGENTX_WHAT_HAPPENS],
];

export default function AgentX() {
  usePageMeta('AgentX', 'AgentX records every M-Pesa Till and Paybill payment the moment it lands, reads statements, tracks who owes you, and answers on WhatsApp in English or Kiswahili.');
  return (
    <>
      <section className="hero" aria-labelledby="ax-h">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 id="ax-h">The accountant inside your Till.</h1>
            <p className="lead">AgentX records every M-Pesa Till and Paybill payment the moment it lands, reads your statements and tracks who owes you. Ask "what did we make this week?" on WhatsApp, in English or Kiswahili.</p>
            <div className="hero__actions">
              <a className="btn btn--marker" href={AGENTX_APP_URL} target="_blank" rel="noopener">Get AgentX</a>
              <Link className="btn btn--ink" to="/book-call">Book a call</Link>
              <a className="link" href="#how">See how it answers</a>
            </div>
          </div>
          <div className="px-visual"><StallScene /></div>
        </div>
      </section>

      <section className="section px-first" aria-labelledby="does-h">
        <div className="wrap">
          <h2 className="px-head" id="does-h">Your books, kept while you work.</h2>
          <ul className="px-grid">
            {DOES.map(([t, d]) => (
              <li key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section px-alt" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <article className="agent">
            <div className="agent__visual">
              <ChatLoop name="AgentX" label="A WhatsApp conversation: the owner asks what the shop made today and AgentX replies that they kept KES 12,450, with every Till payment recorded as it landed and cash sales included. The owner asks who still owes them, and AgentX offers the list of debts it is tracking.">
                <p className="b b--out">What did we make today?<Ticks /></p>
                <p className="b b--in"><b>Today</b><br />You kept <b>KES 12,450</b>. Every Till payment was recorded as it landed, and your cash sales are included.</p>
                <p className="b b--out">Who still owes us?<Ticks /></p>
                <p className="b b--in">I'm tracking every debt you told me about until it's paid. Want the list?</p>
              </ChatLoop>
            </div>
            <div className="agent__text">
              <h2 className="px-sub" id="how-h">Ask on WhatsApp. The books are already done.</h2>
              <dl className="exchange">
                {HOW.map(([k, v]) => (
                  <div key={k} className="exchange__row">
                    <dt>{k}</dt>
                    <dd className={k === 'You send' ? 'said' : undefined}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </div>
      </section>

      <section className="section ax-impact" aria-labelledby="impact-h">
        <div className="wrap">
          <div className="ax-impact__grid">
            <h2 id="impact-h">{AGENTX_IMPACT}.</h2>
            <div className="ax-impact__side">
              <p className="body">Books that keep themselves give a small business a record of what it sells, day after day.</p>
              <p className="body">That record is the first thing a lender asks for.</p>
            </div>
          </div>
          <ul className="with ax-at" aria-label="Keeping the books at Rafeek Smiles Dental">
            <li>Keeping the books at</li>
            <li><img src="/brand/logos/rafeek-ink.png" alt="Rafeek Smiles Dental" width="256" height="160" style={{ height: 56 }} loading="lazy" /></li>
          </ul>
        </div>
      </section>

      <FinalCta title="Tell us what you want recorded or answered." />
    </>
  );
}

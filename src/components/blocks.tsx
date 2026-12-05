import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_PHONE_DISPLAY, MAILTO, WHATSAPP_URL } from '@/config/contacts';
import { hasIO, NF, prefersReducedMotion } from '@/lib/motion';
import Scene from './Scene';

export function LedgerLine({ label, value, night = false }: { label: ReactNode; value: ReactNode; night?: boolean }) {
  return (
    <p className={`ledger-line${night ? ' ledger-line--night' : ''}`}>
      <span>{label}</span>
      <span className="dots" aria-hidden="true" />
      <b>{value}</b>
    </p>
  );
}

/* ---------- Pharmacy daily report: bars pop in, the peak lights, numbers count up ---------- */
const BARS = [22, 30, 38, 42, 36, 30, 24, 26, 34, 48, 70, 100, 84, 62, 40];

export function PharmacySlip() {
  const slipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slip = slipRef.current!;
    if (prefersReducedMotion() || !hasIO) return;
    const bars = Array.from(slip.querySelectorAll<HTMLElement>('.slip__bars i'));
    const peakBar = bars[11];
    const f: Record<string, HTMLElement> = {};
    slip.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => (f[el.dataset.f!] = el));
    let timers: number[] = [];
    let raf = 0;
    let running = false;
    const clearAll = () => {
      timers.forEach(clearTimeout);
      timers = [];
      cancelAnimationFrame(raf);
    };
    const setNums = (cin: number, served: number, hours: number) => {
      f.in.textContent = NF.format(cin);
      f.served.textContent = `${NF.format(served)} (${cin ? Math.round((served / cin) * 100) : 0}%)`;
      f.hours.textContent = hours.toFixed(1);
    };
    slip.classList.add('is-armed');
    const run = () => {
      clearAll();
      running = true;
      bars.forEach((b) => b.classList.remove('on', 'is-lit'));
      f.peak.textContent = '';
      f.peak.classList.remove('typing');
      setNums(0, 0, 0);
      const t0 = performance.now();
      const DUR = 7500;
      let cin = 0, srv = 0, hrs = 0, lastStep = 0;
      bars.forEach((b, i) => timers.push(window.setTimeout(() => b.classList.add('on'), 200 + i * 500)));
      const step = (ts: number) => {
        const p = Math.min(1, (ts - t0) / DUR);
        if (ts - lastStep > 110 + Math.random() * 160 || p === 1) {
          lastStep = ts;
          const jitter = p < 1 ? Math.random() * 0.06 - 0.02 : 0;
          const q = Math.min(1, Math.max(0, p + jitter));
          cin = Math.max(cin, Math.round(287 * q));
          srv = Math.max(srv, Math.min(231, Math.round(cin * (0.76 + Math.random() * 0.06))));
          hrs = Math.max(hrs, Math.round(314 * q) / 10);
          if (p === 1) { cin = 287; srv = 231; hrs = 31.4; }
          setNums(cin, srv, hrs);
        }
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      const peakAt = 200 + 15 * 500 + 200;
      timers.push(window.setTimeout(() => {
        peakBar.classList.add('is-lit');
        const s = '18:00';
        let j = 0;
        f.peak.classList.add('typing');
        const type = () => {
          f.peak.textContent = s.slice(0, ++j);
          if (j < s.length) timers.push(window.setTimeout(type, 110));
          else timers.push(window.setTimeout(() => f.peak.classList.remove('typing'), 900));
        };
        type();
      }, peakAt));
      timers.push(window.setTimeout(run, peakAt + 15000));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) run();
        else if (!e.isIntersecting && running) { clearAll(); running = false; }
      },
      { threshold: 0.35 },
    );
    io.observe(slip);
    return () => { clearAll(); io.disconnect(); };
  }, []);

  return (
    <div className="out__visual" role="img" aria-label="A pharmacy branch's daily report: 287 clients in, 231 served, 31.4 staff-hours, busiest hour 18:00.">
      <div className="slip" ref={slipRef} aria-hidden="true">
        <div className="slip__row"><b>Daily report</b><span className="slip__live"><i />Today</span></div>
        <hr />
        <div className="slip__row"><span>Clients in</span><b data-f="in">287</b></div>
        <div className="slip__row"><span>Served</span><b data-f="served">231 (80%)</b></div>
        <div className="slip__row"><span>Staff-hours</span><b data-f="hours">31.4</b></div>
        <div className="slip__row"><span>Busiest hour</span><b className="slip__peak" data-f="peak">18:00</b></div>
        <div className="slip__bars">
          {BARS.map((h, i) => <i key={i} className={i === 11 ? 'is-lit' : undefined} style={{ height: `${h}%` }} />)}
        </div>
        <div className="slip__axis"><span>7 am</span><span>10 pm</span></div>
      </div>
    </div>
  );
}

/* ---------- Chat that types itself out, rests 15 s, plays again ---------- */
export function ChatLoop({ name, label, children }: { name: string; label: string; children: ReactNode }) {
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chat = chatRef.current!;
    if (prefersReducedMotion() || !hasIO) return;
    const body = chat.querySelector<HTMLElement>('.chat__body')!;
    const msgs = Array.from(body.querySelectorAll<HTMLElement>(':scope > .b'));
    let timers: number[] = [];
    let running = false;
    chat.classList.add('is-armed');
    const clearAll = () => {
      timers.forEach(clearTimeout);
      timers = [];
      body.querySelectorAll('.typing').forEach((t) => t.remove());
    };
    const hideAll = () => msgs.forEach((m) => { m.classList.add('wait'); m.classList.remove('pop'); });
    const show = (m: HTMLElement) => { m.classList.remove('wait', 'pop'); void m.offsetWidth; m.classList.add('pop'); };
    hideAll();
    const play = () => {
      clearAll();
      hideAll();
      running = true;
      let i = 0;
      const next = () => {
        if (i >= msgs.length) {
          timers.push(window.setTimeout(() => { hideAll(); timers.push(window.setTimeout(play, 650)); }, 15000));
          return;
        }
        const m = msgs[i++];
        if (m.classList.contains('b--in')) {
          const t = document.createElement('div');
          t.className = 'b b--in typing';
          t.innerHTML = '<i></i><i></i><i></i>';
          t.style.top = `${m.offsetTop}px`;
          t.style.left = `${m.offsetLeft}px`;
          body.appendChild(t);
          timers.push(window.setTimeout(() => { t.remove(); show(m); timers.push(window.setTimeout(next, 800)); }, 1100));
        } else {
          show(m);
          timers.push(window.setTimeout(next, 850));
        }
      };
      next();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) timers.push(window.setTimeout(play, 300));
        else if (!e.isIntersecting && running) { clearAll(); hideAll(); running = false; }
      },
      { threshold: 0.35 },
    );
    io.observe(chat);
    return () => { clearAll(); io.disconnect(); };
  }, []);

  return (
    <div className="chat" ref={chatRef} role="img" aria-label={label}>
      <div className="chat__bar" aria-hidden="true">
        <span className="chat__av"><svg viewBox="0 0 24 24" fill="none" stroke="#17120F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 12 4l8 16" /></svg></span>
        <span className="chat__who"><b>{name}</b><span>Business account</span></span>
      </div>
      <div className="chat__body" aria-hidden="true">{children}</div>
    </div>
  );
}

/* ---------- The questions table ---------- */
const QUESTIONS: [string, string, ReactNode][] = [
  ['How many staff-hours were worked at the branch yesterday?', 'Roster says 2 staff × 16 hours; actual hours unknown', <><span className="num">31.4</span> staff-hours; first in 06:52, last out 23:08; one person alone from 13:00 to 14:10</>],
  ['How many clients came in?', 'Unknown; the till shows 212 sales', <><span className="num">287</span> clients came in; the busiest hour was 18:00 to 19:00, with 34</>],
  ['How many left with what they came for?', 'Assumed to equal sales', <><span className="num">231</span> served at the counter, 80% of visitors; against 212 sales, 19 enquiries without a purchase</>],
  ['When is each branch busiest?', "The manager's impression", 'Saturdays 10:00 to 13:00 and every evening 18:00 to 21:00; the queue peaked at 6 people at 18:40'],
];

export function QuestionsTable() {
  const ref = useRef<HTMLTableElement>(null);
  useEffect(() => {
    const qt = ref.current!;
    if (prefersReducedMotion() || !hasIO) return;
    qt.classList.add('q-armed');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { qt.classList.add('q-on'); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(qt);
    return () => io.disconnect();
  }, []);
  return (
    <section className="section" aria-labelledby="q-h">
      <div className="wrap">
        <div className="q__head"><h2 id="q-h">The questions you can finally answer.</h2></div>
        <table className="qt" ref={ref}>
          <thead><tr><th scope="col">The question</th><th scope="col">Today</th><th scope="col">With Afrigentic</th></tr></thead>
          <tbody>
            {QUESTIONS.map(([q, today, wa], r) => (
              <tr key={r} style={{ '--r': String(r) } as CSSProperties}>
                <td>{q}</td>
                <td data-l="Today"><span className="struck">{today}</span></td>
                <td data-l="With Afrigentic">{wa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------- How I.R.I.S works ---------- */
export const COMPLIANCE_LINE =
  'Hosted in Nairobi with Triple Two Cloud, a data processor registered with the ODPC. Your data stays in Kenya, in line with the Data Protection Act.';

export function Schematic() {
  const still = prefersReducedMotion();
  const label = 'Your cameras feed a box on your site. Video stays there. Only counts travel, encrypted, to Triple Two Cloud in Nairobi, which serves the dashboard and WhatsApp.';
  return (
    <div className="how">
      <div className="how__head">
        <h2 className="how__title" id="how-h">How I.R.I.S works</h2>
        <p className="body">Set up for whatever your cameras need to see, and run in line with Kenya's Data Protection Act.</p>
      </div>
      <div className="schematic">
        <svg className="sh" viewBox="0 0 1000 300" role="img" aria-label={label}>
          <defs>
            <path id="h-video" d="M156 166 H302" />
            <path id="h-counts" d="M396 169 H598" />
            <path id="h-dash" d="M714 158 C778 158 786 116 844 116" />
            <path id="h-wa" d="M714 182 C778 182 798 234 868 234" />
          </defs>
          <rect className="zone" x="20" y="24" width="470" height="252" rx="16" />
          <text className="zone-lbl" x="42" y="54">Your site</text>
          <rect className="zone" x="540" y="24" width="228" height="252" rx="16" />
          <text className="zone-lbl" x="562" y="54">Kenya</text>
          <g className="stroke"><path d="M64 128 h26 M77 128 v20" /><rect x="70" y="148" width="78" height="36" rx="7" /></g>
          <circle cx="134" cy="166" r="6" fill="#E8722A" />
          <text className="lbl" x="109" y="222" textAnchor="middle">Your cameras</text>
          <text className="sublbl" x="109" y="242" textAnchor="middle">Standard IP CCTV</text>
          <g className="stroke"><rect x="310" y="136" width="82" height="66" rx="8" /><path d="M326 156h50 M326 168h50 M326 180h50" /></g>
          <circle cx="380" cy="192" r="4" fill="#E8722A" />
          <text className="lbl" x="351" y="234" textAnchor="middle">Site box</text>
          <text className="sublbl" x="351" y="254" textAnchor="middle">Counts on site</text>
          <path className="stroke" d="M610 192 h84 a22 22 0 0 0 0 -44 a32 32 0 0 0 -62 -8 a24 24 0 0 0 -22 52 z" />
          <text className="lbl" x="654" y="226" textAnchor="middle">Kenya cloud</text>
          <text className="sublbl" x="654" y="246" textAnchor="middle">Triple Two Cloud, Nairobi</text>
          <g className="stroke"><rect x="848" y="88" width="88" height="58" rx="5" /><path d="M878 160 h28 M892 146 v14" /><rect x="874" y="206" width="36" height="58" rx="7" /><path d="M884 220 h16 M884 229 h11" /></g>
          <rect x="862" y="120" width="10" height="16" fill="#D2CBC1" /><rect x="876" y="110" width="10" height="26" fill="#D2CBC1" /><rect x="890" y="100" width="10" height="36" fill="#E8722A" /><rect x="904" y="114" width="10" height="22" fill="#D2CBC1" /><rect x="918" y="122" width="10" height="14" fill="#D2CBC1" />
          <text className="lbl" x="892" y="188" textAnchor="middle">Dashboard</text>
          <text className="lbl" x="892" y="290" textAnchor="middle">WhatsApp</text>
          <use href="#h-video" className="wire wire--video" /><use href="#h-counts" className="wire wire--on" /><use href="#h-dash" className="wire wire--on" /><use href="#h-wa" className="wire wire--on" />
          <text className="flow" x="229" y="152" textAnchor="middle">video stays here</text>
          <text className="flow flow--on" x="515" y="155" textAnchor="middle">counts only</text>
          <text className="flow flow--on" x="515" y="191" textAnchor="middle">encrypted</text>
          <text className="flow flow--on" x="792" y="176" textAnchor="middle">by 7 am</text>
          {!still && (
            <g className="packets">
              <rect width="6" height="6" x="-3" y="-3" fill="rgba(23,18,15,.4)"><animateMotion dur="1.6s" repeatCount="indefinite"><mpath href="#h-video" /></animateMotion></rect>
              <rect width="6" height="6" x="-3" y="-3" fill="rgba(23,18,15,.4)"><animateMotion dur="1.6s" begin="-.8s" repeatCount="indefinite"><mpath href="#h-video" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#h-counts" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2.8s" begin="-1.2s" repeatCount="indefinite"><mpath href="#h-dash" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2.8s" begin="-2.2s" repeatCount="indefinite"><mpath href="#h-wa" /></animateMotion></rect>
            </g>
          )}
        </svg>
        <svg className="sv" viewBox="0 0 360 590" role="img" aria-label={label}>
          <defs>
            <path id="sv-video" d="M106 112 V162" />
            <path id="sv-counts" d="M106 224 V312" />
            <path id="sv-dash" d="M94 370 C94 420 72 440 72 476" />
            <path id="sv-wa" d="M118 370 C118 420 231 434 231 474" />
          </defs>
          <rect className="zone" x="12" y="14" width="336" height="238" rx="14" />
          <text className="zone-lbl" x="30" y="40">Your site</text>
          <rect className="zone" x="12" y="284" width="336" height="150" rx="14" />
          <text className="zone-lbl" x="30" y="310">Kenya</text>
          <g className="stroke"><path d="M66 58 h24 M78 58 v16" /><rect x="72" y="74" width="68" height="32" rx="6" /></g>
          <circle cx="128" cy="90" r="5" fill="#E8722A" />
          <text className="lbl" x="170" y="88">Your cameras</text>
          <text className="sublbl" x="170" y="106">Standard IP CCTV</text>
          <g className="stroke"><rect x="76" y="166" width="60" height="54" rx="7" /><path d="M88 181h36 M88 191h36 M88 201h36" /></g>
          <circle cx="126" cy="211" r="3.5" fill="#E8722A" />
          <text className="lbl" x="170" y="190">Site box</text>
          <text className="sublbl" x="170" y="208">Counts on site</text>
          <path className="stroke" d="M72 368 h64 a18 18 0 0 0 0 -36 a26 26 0 0 0 -50 -6 a20 20 0 0 0 -14 42 z" />
          <text className="lbl" x="170" y="346">Kenya cloud</text>
          <text className="sublbl" x="170" y="364">Triple Two Cloud, Nairobi</text>
          <g className="stroke"><rect x="34" y="480" width="76" height="50" rx="5" /><path d="M60 542 h24 M72 530 v12" /><rect x="216" y="476" width="30" height="54" rx="6" /><path d="M224 490 h14 M224 498 h10" /></g>
          <rect x="45" y="508" width="9" height="14" fill="#D2CBC1" /><rect x="58" y="499" width="9" height="23" fill="#D2CBC1" /><rect x="71" y="490" width="9" height="32" fill="#E8722A" /><rect x="84" y="503" width="9" height="19" fill="#D2CBC1" />
          <text className="lbl" x="72" y="570" textAnchor="middle">Dashboard</text>
          <text className="lbl" x="231" y="570" textAnchor="middle">WhatsApp</text>
          <use href="#sv-video" className="wire wire--video" /><use href="#sv-counts" className="wire wire--on" /><use href="#sv-dash" className="wire wire--on" /><use href="#sv-wa" className="wire wire--on" />
          <text className="flow" x="120" y="142">video stays here</text>
          <text className="flow flow--on" x="120" y="272">counts only, encrypted</text>
          <text className="flow flow--on" x="172" y="456" textAnchor="middle">by 7 am</text>
          {!still && (
            <g className="packets">
              <rect width="6" height="6" x="-3" y="-3" fill="rgba(23,18,15,.4)"><animateMotion dur="1.4s" repeatCount="indefinite"><mpath href="#sv-video" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#sv-counts" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2.4s" begin="-1s" repeatCount="indefinite"><mpath href="#sv-dash" /></animateMotion></rect>
              <rect width="7" height="7" x="-3.5" y="-3.5" fill="#E8722A"><animateMotion dur="2.4s" begin="-1.8s" repeatCount="indefinite"><mpath href="#sv-wa" /></animateMotion></rect>
            </g>
          )}
        </svg>
      </div>
      <p className="iris__foot">
        <svg viewBox="0 0 24 24" fill="none" stroke="#17120F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.8V20h13V9.8" /><path stroke="#E8722A" d="M9.5 14.5h5" /></svg>
        <span>Video never leaves the site. Only counts do. {COMPLIANCE_LINE}</span>
      </p>
    </div>
  );
}

/* ---------- Trust terms ---------- */
const T_IDENT = (
  <li key="ident">
    <svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 13s3.8-6.5 10-6.5S23 13 23 13s-3.8 6.5-10 6.5S3 13 3 13Z" /><circle cx="13" cy="13" r="3" /><path className="acc" d="M4 22 22 4" /></svg>
    <b>Counts, not identities</b><span>No face recognition, no biometrics, no names.</span>
  </li>
);
const T_KENYA = (
  <li key="kenya">
    <svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 23s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle className="acc" cx="13" cy="11" r="2.4" /></svg>
    <b>Data in Kenya</b><span>Hosted with Triple Two Cloud in Nairobi, a data processor registered with the ODPC, in line with the Data Protection Act.</span>
  </li>
);
const T_OUTAGE = (
  <li key="outage">
    <svg viewBox="0 0 26 26" aria-hidden="true"><rect x="3.5" y="8" width="17" height="10" rx="2" /><path d="M23 11.5v3" /><path className="acc" d="m12.5 9.5-2.5 4h4l-2.5 4" /></svg>
    <b>Works through outages</b><span>Counts wait on site during power or internet cuts, then catch up. Nothing lost.</span>
  </li>
);
const T_YES = (
  <li key="yes">
    <svg viewBox="0 0 26 26" aria-hidden="true"><path d="M5 5h16v11H11l-5 4.5V16H5z" /><path className="acc" d="m9.5 10.8 2.4 2.4 4.6-4.6" /></svg>
    <b>Your "Yes" first</b><span>Agents read freely; every change waits for an approval you control.</span>
  </li>
);
const T_OWN = (wide: boolean) => (
  <li key="own" className={wide ? 'wide' : undefined}>
    <svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="8.5" cy="13" r="4.5" /><path d="M13 13h10M19.5 13v3.5M22.5 13v2.5" /><circle className="acc" cx="8.5" cy="13" r="1.2" /></svg>
    <b>You own your data</b><span>And the business logic we build for you.</span>
  </li>
);

/** `full` covers cameras and books (home, I.R.I.S); `books` is for the agent pages, where no camera is involved. */
export function TrustTerms({ variant = 'full' }: { variant?: 'full' | 'books' }) {
  const books = variant === 'books';
  return (
    <section className="section" aria-labelledby="terms-h">
      <div className="wrap terms__grid">
        <h2 id="terms-h">{books ? 'Built to be trusted with your books.' : 'Built to be trusted with your cameras and your books.'}</h2>
        <ul className="terms">{books ? [T_YES, T_OWN(false)] : [T_IDENT, T_KENYA, T_OUTAGE, T_YES, T_OWN(true)]}</ul>
      </div>
    </section>
  );
}

/* ---------- Lua band ---------- */
export function LuaBand() {
  return (
    <section className="lua" aria-labelledby="lua-h">
      <div className="wrap">
        <div>
          <img className="lua__logo" src="/brand/logos/lua-white.png" alt="Lua AI" width="393" height="160" loading="lazy" />
          <h2 id="lua-h">Lua AI's East Africa implementation partner.</h2>
        </div>
        <div className="lua__side">
          <p><strong>Lua AI builds the agent platform; Afrigentic designs, builds and runs agents on it for East African businesses.</strong> Lua AI is backed by Y Combinator (F25).</p>
          <a className="link" href="https://heylua.ai" rel="noopener" target="_blank">Visit heylua.ai</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final call to action, with the counting field behind ---------- */
export function FinalCta({ title = 'Tell us what you want counted, recorded or answered.' }: { title?: string }) {
  return (
    <section className="cta-band" aria-labelledby="cta-h">
      <Scene kind="signal" className="signal-field" theme="dark" />
      <div className="wrap cta-band__in">
        <div className="cta-band__copy">
          <h2 id="cta-h">{title}</h2>
          <p>30 minutes, no obligation. You leave with a clear yes or no on whether we can build it, and what it costs.</p>
          <div className="cta-band__actions">
            <Link className="btn btn--marker" to="/book-call">Book a call</Link>
            <a className="btn btn--ghost" href={MAILTO}>Email us</a>
          </div>
          <a className="wa" href={WHATSAPP_URL}>or WhatsApp {CONTACT_PHONE_DISPLAY}</a>
          <LedgerLine label="Weeks to a validated pilot" value="12" night />
        </div>
      </div>
    </section>
  );
}

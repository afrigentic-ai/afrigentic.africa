import { CUSTOM_AGENT_URL } from '@/config/contacts';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { NF, prefersReducedMotion } from '@/lib/motion';

/* The tally: 44 pencil strokes the attendant wrote, plus the 4 the camera also saw. Seeded, so it is the same on every visit. */
type Mark = { x1: number; y1: number; x2: number; y2: number };
const TALLY = (() => {
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  const marks: Mark[] = [];
  for (let g = 0; g < 10; g++) {
    const row = Math.floor(g / 5), gx = 18 + (g % 5) * 56, y = 14 + row * 62;
    for (let i = 0; i < 4; i++) {
      const x = gx + i * 9;
      marks.push({ x1: x + rnd() * 1.6, y1: y + rnd() * 2, x2: x + 1.2 + rnd() * 2.4, y2: y + 40 + rnd() * 2.5 });
    }
    marks.push({ x1: gx - 6 + rnd() * 2, y1: y + 33 + rnd() * 2, x2: gx + 33 + rnd() * 2, y2: y + 7 + rnd() * 2 });
  }
  const pencil = marks.slice(0, 44);
  const ghosts = marks.slice(44, 48);
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  ghosts.forEach((m) => {
    minX = Math.min(minX, m.x1, m.x2); maxX = Math.max(maxX, m.x1, m.x2);
    minY = Math.min(minY, m.y1, m.y2); maxY = Math.max(maxY, m.y1, m.y2);
  });
  const cx = (minX + maxX) / 2 + 1, cy = (minY + maxY) / 2, rx = (maxX - minX) / 2 + 11, ry = (maxY - minY) / 2 + 10;
  let d = '';
  const steps = 72, start = -2.4;
  for (let k = 0; k <= steps; k++) {
    const a = start + (k / steps) * (Math.PI * 2 + 0.55);
    const wob = 1 + Math.sin(k * 0.45) * 0.03 + (k > steps - 9 ? (k - steps + 9) * 0.009 : 0);
    d += `${k ? ' L' : 'M'}${(cx + Math.cos(a) * rx * wob).toFixed(1)} ${(cy + Math.sin(a) * ry * wob).toFixed(1)}`;
  }
  return { pencil, ghosts, ring: d };
})();

const line = (m: Mark, cls: string, i: number, pl: boolean) => (
  <line
    key={`${cls}${i}`}
    x1={m.x1.toFixed(1)} y1={m.y1.toFixed(1)} x2={m.x2.toFixed(1)} y2={m.y2.toFixed(1)}
    className={cls}
    pathLength={pl ? 1 : undefined}
    style={{ ['--i' as string]: i }}
  />
);

/** "today: N": a slow live count for this visit. Slow for the first seconds, then steadier, ~150 after an hour, then back to 1. */
function RecCount() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const KEY = 'afg-visit-start', HOUR = 3600;
    let startAt = 0;
    try { startAt = Number(sessionStorage.getItem(KEY)); } catch { /* private mode */ }
    const save = () => { try { sessionStorage.setItem(KEY, String(startAt)); } catch { /* ignore */ } };
    if (!startAt || (Date.now() - startAt) / 1000 >= HOUR) { startAt = Date.now(); save(); }
    const target = (t: number) => 1 + (149 * (1 - Math.exp(-t / 900))) / (1 - Math.exp(-4));
    const elapsed = () => (Date.now() - startAt) / 1000;
    let n = Math.max(1, Math.floor(target(elapsed())));
    el.textContent = NF.format(n);
    if (prefersReducedMotion()) return;
    let timer = 0;
    const tick = () => {
      const t = elapsed();
      if (t >= HOUR) { startAt = Date.now(); save(); n = 1; el.textContent = '1'; timer = window.setTimeout(tick, 3000); return; }
      const tg = target(t);
      if (n < tg) { n += tg - n >= 1 && Math.random() < 0.18 ? 2 : 1; el.textContent = NF.format(n); }
      const stretch = Math.min(3, Math.exp(t / 1800));
      timer = window.setTimeout(tick, (1500 + Math.random() * 4500) * stretch);
    };
    timer = window.setTimeout(tick, n === 1 ? 2800 + Math.random() * 500 : 1500 + Math.random() * 2500);
    return () => window.clearTimeout(timer);
  }, []);
  return <span ref={ref}>1</span>;
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const bal = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const html = document.documentElement;
    html.classList.add('js-play');
    stage.current!.classList.add('is-playing');
    bal.current!.textContent = '11,950.00';
    const t = window.setTimeout(() => { if (bal.current) bal.current.textContent = '12,450.00'; }, 4350);
    return () => { window.clearTimeout(t); html.classList.remove('js-play'); };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <h1 id="hero-h">
            Your cameras already see your business. We make them{' '}
            <span className="boxed">count.<span className="rec-tag" aria-hidden="true"><i />today: <RecCount /></span></span>
          </h1>
          <p className="lead">Afrigentic turns the CCTV you already have into the numbers you run on: cars washed, clients served, your busiest hour. Saving business owners time and peace of mind across Kenya today.</p>
          <div className="hero__actions">
            <Link className="btn btn--marker" to="/book-call">Book a 30-minute call</Link>
            <a className="link" href={CUSTOM_AGENT_URL} target="_blank" rel="noopener">Get your custom agent</a>
          </div>
          <p className="partner">
            <img src="/brand/logos/lua-color-ink.png" alt="Lua AI" width="700" height="267" />
            <span><strong>East Africa Implementation partner, Lua AI</strong></span>
          </p>
        </div>

        <div className="stage" ref={stage} role="img" aria-label="A carwash's hand tally and till receipt say 44 washes were paid; the camera counted 48, so 4 are unaccounted for. Below, an M-Pesa payment is posted straight into the sales ledger.">
          <div className="row row--cam" aria-hidden="true">
            <div className="paper clip">
              <div className="clip__head"><b>Cars today (by hand)</b><span>Wash bay 1</span></div>
              <svg className="tally" viewBox="0 0 300 132">
                {TALLY.pencil.map((m, i) => line(m, 's', i, true))}
                {TALLY.ghosts.map((m, i) => line(m, 'g', i, false))}
                <path d={TALLY.ring} className="ring" pathLength={1} />
              </svg>
            </div>
            <div className="paper receipt">
              <div className="receipt__c"><b>WASH BAY 1</b><br />Z-REPORT</div>
              <hr className="rule-dash" />
              <div className="receipt__row"><span>Paid washes</span><b>44</b></div>
              <div className="receipt__row"><span>Cash and M-Pesa</span></div>
              <hr className="rule-dash" />
              <div className="receipt__c">THANK YOU</div>
            </div>
            <div className="count">
              <div className="count__head">
                <span className="mark"><svg viewBox="0 0 24 24" fill="none" stroke="#17120F" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 12 4l8 16" /></svg></span>
                I.R.I.S, wash bay 1, today
              </div>
              <div className="count__row">
                <div className="count__cell"><div className="count__n">48</div><div className="count__l">counted by camera</div></div>
                <div className="count__cell"><div className="count__n">44</div><div className="count__l">paid</div></div>
                <div className="count__cell count__cell--gap"><div className="count__n"><span className="hl">4</span></div><div className="count__l">unaccounted</div></div>
              </div>
            </div>
          </div>
          <div className="row row--pay" aria-hidden="true">
            <div className="paper sms">
              <div className="sms__from"><span className="sms__av">M</span>MPESA</div>
              <div className="sms__body">SL47HX2Q9C Confirmed. Ksh500.00 received from JOHN KAMAU 0712•••678 on 4/12/26 at 4:52 PM.</div>
            </div>
            <svg className="flow-arrow flow-arrow--wide" viewBox="0 0 100 70"><path pathLength={1} d="M3 22 C38 2 70 14 92 48" /><path pathLength={1} d="M90.9 35.1 L92 48 L80.7 41.7" /></svg>
            <svg className="flow-arrow flow-arrow--tall" viewBox="0 0 60 100"><path pathLength={1} d="M14 4 C4 40 20 70 44 92" /><path pathLength={1} d="M40 80.7 L44 92 L32.4 89" /></svg>
            <div className="paper ledger">
              <div className="ledger__head"><b>SALES LEDGER</b><span>04/12/26</span></div>
              <hr />
              <div className="ledger__row ledger__row--old"><span>16:31</span><span>Till payment</span><span>+1,200.00</span></div>
              <div className="ledger__new">
                <div className="ledger__row"><span>16:52</span><span>JOHN KAMAU</span><span>+500.00</span></div>
                <div className="ledger__sub">Till · M-Pesa<br />SL47HX2Q9C</div>
              </div>
              <hr />
              <div className="ledger__bal"><span>Balance</span><b ref={bal}>12,450.00</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

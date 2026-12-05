import { SITES } from '@/config/sites';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { lastMonthWashes } from '@/lib/washes';
import { ChatLoop, LedgerLine, PharmacySlip } from './blocks';
import { Ticks } from './Icons';
import { DualVideo, PhoneVideo, ReelVideo } from './media';
import Scene from './Scene';

export const CARWASH_LABEL =
  'A carwash bay: a car drives in, the camera starts counting, and the attendant washes it outside and then inside; then a second car goes up on the ramp for an underbody wash, and the count and the service type update each time.';

export function CarwashScene() {
  return <Scene kind="carwash" className="scene scene--carwash" label={CARWASH_LABEL} />;
}

export function CarwashMath() {
  return (
    <div className="eq" role="img" aria-label="48 counted by camera, minus 44 paid, equals 4 washes unaccounted for">
      <span><b>48</b><small>counted by camera</small></span>
      <span className="op" aria-hidden="true">−</span>
      <span><b>44</b><small>paid</small></span>
      <span className="op" aria-hidden="true">=</span>
      <span className="gap"><b>4</b><small>washes unaccounted for</small></span>
    </div>
  );
}

export function WashesLine() {
  const { washes, month } = lastMonthWashes();
  return <LedgerLine label={`Busiest carwash in ${month}`} value={`${washes} washes`} />;
}

/** The three I.R.I.S use cases: carwash, pharmacy branches, commercial spaces. */
export function IrisOutcomes() {
  return (
    <div className="outcomes">
      <article className="out">
        <div className="out__visual"><ReelVideo /></div>
        <h3>Carwash</h3>
        <div className="out__body">
          <p>Every vehicle in and out of the bay, its type, type of service on it, and wash time.</p>
          <CarwashMath />
          <p>The owner asks for the numbers on WhatsApp, in English or Swahili.</p>
        </div>
        <WashesLine />
      </article>
      <article className="out">
        <PharmacySlip />
        <h3>Pharmacy branches</h3>
        <div className="out__body">
          <p>Staff-hours on the floor, clients in, clients served and the busiest hour, for each branch.</p>
        </div>
        <LedgerLine label="Pharmacy branches" value="8" />
      </article>
      <article className="out">
        <DualVideo />
        <h3>Commercial spaces and sites</h3>
        <div className="out__body">
          <p>People, vehicles, direction of travel, time on site: whatever the site needs counted, day and night.</p>
        </div>
        <LedgerLine label="Road-user classes told apart" value="14" />
      </article>
    </div>
  );
}

function Exchange({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="exchange">
      {rows.map(([k, v], i) => (
        <div key={i} className="exchange__row">
          <dt>{k}</dt>
          <dd className={k === 'You send' ? 'said' : undefined}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function More({ to, children }: { to?: string; children: ReactNode }) {
  return to ? <Link className="link agent__link" to={to}>{children}</Link> : null;
}

export function IrisWhatsAppAgent({ more }: { more?: string }) {
  return (
    <article className="agent" id="iris-whatsapp" aria-labelledby="iw-h">
      <div className="agent__visual">
        <PhoneVideo
          src="/media/iris-whatsapp.mp4"
          poster="/media/iris-whatsapp.jpg"
          label="A screen recording of the I.R.I.S assistant on WhatsApp answering a carwash owner's questions: busiest hours, a pie chart of vehicle types, the longest wash and whether the camera is online"
        />
      </div>
      <div className="agent__text">
        <h3 id="iw-h">I.R.I.S on your WhatsApp</h3>
        <p className="agent__tag">Ask your cameras.</p>
        <Exchange rows={[
          ['You send', '"What\'s the longest a car has taken to wash?"'],
          ['What happens', 'The longest, the typical and the fastest wash come back in seconds, straight from the camera\'s counts.'],
        ]} />
        <p className="agent__more">Wash counts, busiest hours, how long a car took, whether a camera is online. The answer comes back as a message or a chart.</p>
        <More to={more}>More on I.R.I.S</More>
      </div>
    </article>
  );
}

export function OdooChat() {
  return (
    <ChatLoop name="Odoo on WhatsApp" label="A WhatsApp conversation: the owner asks which supplier orders are late, then asks to confirm an order, and the agent waits for a Yes before writing anything.">
      <p className="b b--out">Which supplier orders are late?<Ticks /></p>
      <div className="b b--in">Two orders are past their expected date:
        <ul><li><b>MedSource Distributors</b>: nothing has arrived yet.</li><li><b>Afya Supplies Ltd</b>: part of it has arrived.</li></ul>
      </div>
      <p className="b b--out">Confirm the Pwani Packaging order<Ticks /></p>
      <p className="b b--in"><b>Confirm purchase order</b><br />Pwani Packaging<span className="confirm">Should I proceed? Reply <b>Yes</b> to confirm.</span></p>
    </ChatLoop>
  );
}

/** Client logos for the Odoo agent. `partner={false}` hides the "With Blackpaw Innovations" part when the page already names them. */
export function OdooClients({ partner = true }: { partner?: boolean }) {
  return (
    <ul className="with" aria-label={partner ? "Built with Blackpaw Innovations for Mwihaki's Intimates, Seawell Opticians and Lyzline Imports" : "Running for Mwihaki's Intimates, Seawell Opticians and Lyzline Imports"}>
      {partner && (
        <>
          <li>With</li>
          <li><a href={SITES.blackpaw} target="_blank" rel="noopener" aria-label="Blackpaw Innovations"><img src="/brand/logos/blackpaw-ink.png" alt="" width="140" height="160" style={{ height: 30 }} loading="lazy" /><span className="name">Blackpaw<br />Innovations</span></a></li>
          <li aria-hidden="true"><span className="sep" /></li>
        </>
      )}
      <li>{partner ? 'for' : 'Running for'}</li>
      <li><a href={SITES.mwihaki} target="_blank" rel="noopener"><img src="/brand/logos/mwihaki-ink.png" alt="Mwihaki's Intimates" width="215" height="160" style={{ height: 32 }} loading="lazy" /></a></li>
      <li><img src="/brand/logos/seawell-ink.png" alt="Seawell Opticians" width="276" height="160" style={{ height: 32 }} loading="lazy" /></li>
      <li><a href={SITES.liz} target="_blank" rel="noopener"><img src="/brand/logos/liz-ink.png" alt="Lyzline Imports" width="636" height="160" style={{ height: 20 }} loading="lazy" /></a></li>
    </ul>
  );
}

export function OdooAgent({ more }: { more?: string }) {
  return (
    <article className="agent agent--flip" id="odoo" aria-labelledby="odoo-h">
      <div className="agent__visual"><OdooChat /></div>
      <div className="agent__text">
        <h3 id="odoo-h">Odoo on your WhatsApp</h3>
        <p className="agent__tag">The answers Odoo holds, in a chat.</p>
        <Exchange rows={[
          ['You send', '"Which supplier orders are late?"'],
          ['What happens', 'The agent checks your purchase orders, gives each one\'s expected date and flags what hasn\'t arrived. Nothing changes.'],
          ['You send', '"Confirm the Pwani Packaging order"'],
          ['What happens', 'The agent shows exactly what it will change, then waits. Nothing is written until you reply Yes.'],
        ]} />
        <OdooClients />
        <More to={more}>More on Odoo on your WhatsApp</More>
      </div>
    </article>
  );
}

export const STALL_LABEL =
  'A shop owner serves customers one at a time and writes each sale down, until a rush arrives too fast to record and the owner starts to sweat. The owner then asks AgentX on WhatsApp what the shop made today, and gets the total.';

export function StallScene() {
  return <Scene kind="stall" className="scene scene--stall" label={STALL_LABEL} />;
}

export const AGENTX_WHAT_HAPPENS =
  'Automated accounting. Every M-Pesa payment was recorded the moment it landed, so the answer comes back in seconds, in English or Kiswahili.';
export const AGENTX_IMPACT = 'Readying small businesspeople for access to financial services';

export function AgentXAgent({ more }: { more?: string }) {
  return (
    <article className="agent" id="agentx" aria-labelledby="agentx-h">
      <div className="agent__visual"><StallScene /></div>
      <div className="agent__text">
        <h3 id="agentx-h">AgentX</h3>
        <p className="agent__tag">The accountant inside your Till.</p>
        <Exchange rows={[
          ['You send', '"What did we make today?"'],
          ['What happens', AGENTX_WHAT_HAPPENS],
          ['Impact', AGENTX_IMPACT],
        ]} />
        <p className="agent__more">Debts tracked, "what did we make this week?" answered in seconds, and no more payments written in a book.</p>
        <ul className="with" aria-label="Keeping the books at Rafeek Smiles Dental">
          <li>Keeping the books at</li>
          <li><a href={SITES.rafeek} target="_blank" rel="noopener"><img src="/brand/logos/rafeek-ink.png" alt="Rafeek Smiles Dental" width="256" height="160" style={{ height: 40 }} loading="lazy" /></a></li>
        </ul>
        <More to={more}>More on AgentX</More>
      </div>
    </article>
  );
}

export const FLEET_PARAGRAPH =
  'An agent fleet is a team of AI agents, each with one job (for example counting your footfall, recording transactions, reading your inventory, and reporting to your WhatsApp) that hand work to each other on the tools your staff already use. They are a digital, autonomous team in your business.';

export function FleetSection() {
  return (
    <section className="section office" aria-labelledby="office-h">
      <div className="wrap">
        <div className="office__head">
          <h2 id="office-h">A fleet of agents: one office, several agents, one owner in control.</h2>
          <p className="body">{FLEET_PARAGRAPH}</p>
        </div>
        <Scene
          kind="office"
          className="office__stage"
          label="An office run by a fleet of agents: the door camera counts each visitor, AgentX records M-Pesa payments at the till, the Odoo analyst flags late orders, and the manager gets the daily report. Then a visitor slips an item into a bag at the shelves; the shelf camera flags it and the manager is alerted."
        />
        <ol className="steps">
          <li><span className="n">1</span><h3>The camera counts the door</h3><p>Every client who walks in, counted at the line. Nobody identified.</p></li>
          <li><span className="n">2</span><h3>AgentX records the till</h3><p>Each M-Pesa payment written into the books the moment it lands.</p></li>
          <li><span className="n">3</span><h3>The analyst reads Odoo</h3><p>Late supplier orders and low stock, flagged from your ERP.</p></li>
          <li><span className="n">4</span><h3>You get the summary</h3><p>One WhatsApp message with what happened, and what needs your Yes.</p></li>
        </ol>
        <p className="office__note"><img src="/brand/logos/lua-ink.png" alt="" width="393" height="160" loading="lazy" />Built in Lua AI's Studio.</p>
      </div>
    </section>
  );
}

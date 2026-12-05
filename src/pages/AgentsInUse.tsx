import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { FinalCta } from '@/components/blocks';
import { LoopVideo, useLoopVideo } from '@/components/media';
import { OdooClients } from '@/components/products';

interface ClipItem {
  /** Path without extension: the .mp4 and its .jpg poster sit side by side. */
  src: string;
  title: string;
  line: string;
  label: string;
  /** Width / height of the recording, for phone frames. */
  ratio?: string;
}

/** A phone-framed or card-shaped (4:5) looping clip, loaded only when it scrolls into view. */
function Clip({ src, label, shape, ratio }: { src: string; label: string; shape: 'phone' | 'card'; ratio?: string }) {
  const { videoRef, button } = useLoopVideo();
  return (
    <div className={`iu-frame iu-frame--${shape}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <LoopVideo videoRef={videoRef} sources={[{ src: `${src}.mp4` }]} poster={`${src}.jpg`} label={label} preload="none" />
      {button}
    </div>
  );
}

const IRIS: ClipItem[] = [
  {
    src: '/media/iris-carwash-reel',
    ratio: '540 / 954',
    title: 'Counting the carwash bay',
    line: 'The owner was counting cars on CCTV playback at night. Now the camera counts every car, and the count is checked against the money taken.',
    label: "Afrigentic's carwash film: the camera counts every car through the wash bay and the owner asks for the numbers on WhatsApp",
  },
  {
    src: '/media/iris-whatsapp',
    ratio: '720 / 1560',
    title: 'The owner asks on WhatsApp',
    line: 'The owner asked for the busiest hours, a chart of vehicle types and the longest wash. Each answer came back in the chat.',
    label: "A screen recording of the I.R.I.S assistant on WhatsApp answering a carwash owner's questions: busiest hours, a pie chart of vehicle types, the longest wash and whether the camera is online",
  },
];

const ODOO: ClipItem[] = [
  {
    src: '/media/in-use/odoo-purchase',
    title: 'Late supplier orders, flagged',
    line: 'The owner asked which supplier orders were late. The agent listed each one, what had arrived, and changed nothing.',
    label: 'Odoo on WhatsApp, purchasing: the owner asks which supplier orders are late, what is still to come from a supplier, and whether a bill has been paid. Each answer comes from the Odoo purchase records.',
  },
  {
    src: '/media/in-use/odoo-accounting',
    title: 'The books, updated from the chat',
    line: 'The owner said a customer had paid an invoice. The agent found it, waited for Yes, then marked it paid.',
    label: 'Odoo on WhatsApp, accounting: the owner asks for a draft invoice, records a customer payment and approves a supplier bill. Each time the agent shows the change and waits for Yes.',
  },
  {
    src: '/media/in-use/odoo-inventory',
    title: 'Stock counted and corrected',
    line: 'The owner found more units in another box and asked to set the count to 25. The agent showed the change, waited for Yes, then updated the stock.',
    label: 'Odoo on WhatsApp, inventory: the owner checks stock, scraps damaged units, recounts a product and archives another. Nothing changes until the owner replies Yes.',
  },
  {
    src: '/media/in-use/odoo-expenses',
    title: 'A receipt logged at the pump',
    line: 'A driver sent a fuel receipt in one message. The agent drafted the expense, fixed a wrong amount when asked, and the report was approved from the road.',
    label: 'Odoo on WhatsApp, expenses: a fuel receipt is logged in one message, a wrong amount is corrected, and an expense report is approved. Each change waits for Yes.',
  },
  {
    src: '/media/in-use/odoo-expense-reports',
    title: 'Expense reports, checked from the road',
    line: "The owner asked whether a report was approved, whose reports were waiting and what was in one. Four answers, and nothing changed.",
    label: "Odoo on WhatsApp, expense reports: a safari company's owner asks about approval status, reports by employee and the lines in a report. The agent only reads.",
  },
  {
    src: '/media/in-use/odoo-crm-pipeline',
    title: 'The sales pipeline, on WhatsApp',
    line: 'The owner asked for deals by stage and the leads still to qualify. The agent read Odoo CRM and changed nothing.',
    label: 'Odoo on WhatsApp, CRM: the owner asks for the pipeline by stage, a deal before a meeting and the leads still to qualify. The agent reads only and points changes back to Odoo.',
  },
  {
    src: '/media/in-use/odoo-crm-changes',
    title: 'A new lead, logged after the meeting',
    line: 'Leaving a meeting, the owner sent the new contact and deal in one message. The agent saved both after Yes, and archived a lost lead instead of deleting it.',
    label: 'Odoo on WhatsApp, CRM changes: a new contact and deal are recorded from the car park, details are updated, and a lost lead is archived. Each change waits for Yes.',
  },
];

function Group({ id, title, body, more, moreTo, items, shape, extra }: {
  id: string;
  title: string;
  body: string;
  more: string;
  moreTo: string;
  items: ClipItem[];
  shape: 'phone' | 'card';
  extra?: ReactNode;
}) {
  return (
    <section className={`iu-group iu-group--${shape}`} aria-labelledby={`${id}-h`}>
      <div className="iu-group__head">
        <h2 id={`${id}-h`}>{title}</h2>
        <div className="iu-group__side">
          <p className="body">{body}</p>
          {extra}
          <Link className="link" to={moreTo}>{more}</Link>
        </div>
      </div>
      <ul className={`iu-grid iu-grid--${shape}`}>
        {items.map((c) => (
          <li key={c.src} className="iu-item">
            <Clip src={c.src} label={c.label} shape={shape} ratio={c.ratio} />
            <h3>{c.title}</h3>
            <p>{c.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AgentsInUse() {
  usePageMeta(
    'Our agents in use',
    'Short clips of Afrigentic\'s agents at work on WhatsApp: I.R.I.S counting a carwash bay and answering the owner, and Odoo answering and updating business records from a chat.',
  );
  return (
    <>
      <section className="iu-hero" aria-labelledby="iu-h">
        <div className="wrap iu-hero__grid">
          <h1 id="iu-h">Our agents in use.</h1>
          <p className="lead">Short clips of the agents at work: I.R.I.S counting a carwash bay and answering the owner, and Odoo answering and updating a business's records, all from WhatsApp.</p>
        </div>
      </section>

      <div className="section iu">
        <div className="wrap">
          <Group
            id="iu-iris"
            title="I.R.I.S on WhatsApp"
            body="The camera counts what matters in the business. The owner asks for the numbers in a chat."
            more="More on I.R.I.S"
            moreTo="/iris"
            items={IRIS}
            shape="phone"
          />
          <Group
            id="iu-odoo"
            title="Odoo on your WhatsApp"
            body="Ask about orders, invoices and stock in plain words. Nothing in Odoo changes until you reply Yes."
            more="More on Odoo on your WhatsApp"
            moreTo="/odoo"
            items={ODOO}
            shape="card"
            extra={<OdooClients />}
          />
        </div>
      </div>

      <FinalCta />
    </>
  );
}

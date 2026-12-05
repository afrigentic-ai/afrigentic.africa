import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import CameraRow from '@/components/CameraRow';
import Hero from '@/components/Hero';
import { TrustRows } from '@/components/Marquee';
import { FinalCta, LuaBand, QuestionsTable, Schematic, TrustTerms } from '@/components/blocks';
import { AgentXAgent, CarwashScene, FleetSection, IrisOutcomes, IrisWhatsAppAgent, OdooAgent } from '@/components/products';

export default function Home() {
  usePageMeta('', 'Afrigentic turns the CCTV you already have into the numbers you run on: cars washed, clients served, your busiest hour. Lua AI\'s East Africa implementation partner, in Nairobi.');
  return (
    <>
      <Hero />

      <CameraRow>
        <p className="cam__note"><strong>I.R.I.S counts whatever your business runs on: cars through a wash bay, clients through a door, minutes in a queue.</strong></p>
      </CameraRow>

      <TrustRows />

      <section className="section" aria-labelledby="pillars-h">
        <div className="wrap">
          <h2 className="pillars__head" id="pillars-h">Other than customized solutions, we've deployed at scale.</h2>
          <div className="pillars__grid">
            <article className="pillar">
              <p className="pillar__kind">Vision <span>I.R.I.S</span></p>
              <p>Counts vehicles, people and time from the cameras you already have. No new sensors, no faces, no names.</p>
              <Link className="link" to="/iris">Explore I.R.I.S</Link>
            </article>
            <article className="pillar">
              <p className="pillar__kind">AgentX <span>M-Pesa books</span></p>
              <p>The accountant inside your Till. Every M-Pesa payment recorded as it lands, and answers on WhatsApp.</p>
              <Link className="link" to="/agentx">Meet AgentX</Link>
            </article>
            <article className="pillar">
              <p className="pillar__kind">Odoo <span>on your WhatsApp</span></p>
              <p>Stock, sales, supplier orders and expenses, answered in a chat. Nothing changes until you reply Yes.</p>
              <Link className="link" to="/odoo">See it answer</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section iris" id="iris" aria-labelledby="iris-h">
        <div className="wrap">
          <div className="iris__head">
            <h2 id="iris-h">From CCTV playback at 10 pm to a number on WhatsApp by 7 am.</h2>
            <p className="body">I.R.I.S, Integrated and Responsive Intelligent Surveillance, works on the cameras already on your walls and counts what you tell it matters: cars, clients, services, minutes.</p>
          </div>
          <CarwashScene />
          <IrisOutcomes />
          <Schematic />
        </div>
      </section>

      <QuestionsTable />

      <section className="section" id="agents" aria-labelledby="agents-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="agents__head" id="agents-h">Agents that do the work, and wait for your "Yes".</h2>
          <IrisWhatsAppAgent more="/iris" />
          <OdooAgent more="/odoo" />
          <AgentXAgent more="/agentx" />
        </div>
      </section>

      <LuaBand />
      <FleetSection />
      <TrustTerms />
      <FinalCta />
    </>
  );
}

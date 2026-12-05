import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import CameraRow from '@/components/CameraRow';
import { FinalCta, QuestionsTable, Schematic, TrustTerms } from '@/components/blocks';
import { CarwashScene, IrisOutcomes, IrisWhatsAppAgent } from '@/components/products';

const RECORDED: [string, string][] = [
  ['In and out', 'The moment each vehicle enters the bay and the moment it leaves.'],
  ['Vehicle type', 'What kind of vehicle came in.'],
  ['Service', 'Exterior, inner or under wash.'],
  ['Wash time', 'How long the vehicle spent in the bay.'],
];

const STEPS: [string, string][] = [
  ['A 30-minute call', 'You tell us what you need counted, and where.'],
  ['We connect on site', 'To the IP cameras you already have. Video stays on your site.'],
  ['Counts are checked', 'I.R.I.S runs, and we check its counts against your own records.'],
  ['The summary lands', 'A daily summary on WhatsApp, with the detail on the dashboard.'],
];

export default function Iris() {
  usePageMeta(
    'I.R.I.S',
    'I.R.I.S turns the CCTV you already have into the numbers you run on: vehicles washed, clients served, your busiest hour. No new sensors, no faces, no names. Data stays in Kenya.',
  );
  return (
    <>
      <section className="irisp-hero" aria-labelledby="irisp-h">
        <div className="wrap irisp-hero__grid">
          <h1 id="irisp-h">I.R.I.S turns the cameras you already have into the numbers you run on.</h1>
          <div className="irisp-hero__side">
            <p className="lead">
              I.R.I.S, Integrated and Responsive Intelligent Surveillance, works on standard IP CCTV. No new sensors, no faces, no names. It counts what you tell it matters.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--marker" to="/book-call">Book a call</Link>
              <a className="link" href="#how">How I.R.I.S works</a>
            </div>
          </div>
        </div>
      </section>

      <CameraRow id="film">
        <p className="cam__note">
          <strong>I.R.I.S counts whatever your business runs on.</strong> Here it is a Nairobi street: matatus, motorcycles, cars, buses and people on foot, each counted as they cross.
        </p>
      </CameraRow>

      <section className="section iris" aria-labelledby="bay-h">
        <div className="wrap">
          <div className="iris__head">
            <h2 id="bay-h">Carwashes and garages: every vehicle through the bay, counted.</h2>
            <p className="body">One camera over the wash bay. I.R.I.S follows each vehicle from the moment it drives in to the moment it leaves.</p>
          </div>
          <CarwashScene />
          <div className="irisp-bay">
            <div className="irisp-bay__copy">
              <h3>What I.R.I.S records for each vehicle</h3>
              <p className="body">The owner asks for the numbers on WhatsApp, in English or Swahili, and gets them back in seconds.</p>
            </div>
            <dl className="irisp-rec">
              {RECORDED.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="where-h">
        <div className="wrap">
          <div className="iris__head">
            <h2 id="where-h">Where I.R.I.S runs.</h2>
            <p className="body">Carwashes, pharmacy branches, and commercial spaces and sites. Each counts something different, from the same kind of camera.</p>
          </div>
          <IrisOutcomes />
        </div>
      </section>

      <section className="section iris irisp-how" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <Schematic />
        </div>
      </section>

      <QuestionsTable />

      <section className="section irisp-ask" aria-labelledby="ask-h">
        <div className="wrap">
          <h2 className="agents__head" id="ask-h">Your numbers, in the chat you already use.</h2>
          <IrisWhatsAppAgent />
        </div>
      </section>

      <section className="section iris" aria-labelledby="pilot-h">
        <div className="wrap">
          <div className="iris__head">
            <h2 id="pilot-h">From first call to a validated pilot.</h2>
            <p className="body">Four steps, on the cameras you already have.</p>
          </div>
          <ol className="steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="n">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TrustTerms />
      <FinalCta title="Tell us what you want your cameras to count." />
    </>
  );
}

import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../../config/contacts';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-semibold mb-4 text-foreground">{children}</h2>
);

const Para = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{children}</p>
);

const Bullets = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc pl-6 mb-4 text-sm leading-relaxed text-muted-foreground space-y-1">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-muted text-foreground font-sans">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="font-mono text-xs tracking-[3px] uppercase text-primary-strong hover:text-brand-orange-light transition-colors">
          ← Afrigentic
        </Link>
        <h1 className="text-4xl font-extrabold mt-6 mb-2 tracking-tight">Terms of Service</h1>
        <p className="mb-12 text-xs font-mono uppercase tracking-[2px] text-muted-foreground/70">Last updated: June 2, 2026</p>

        <section className="mb-10">
          <SectionTitle>1. Introduction</SectionTitle>
          <Para>
            These Terms govern your use of the Afrigentic website at this domain and any engagement with Digital
            Autonomous Teams and Employees, trading as Afrigentic ("Afrigentic", "we", "us", "our"), a private limited
            company registered in Kenya. By using the site or engaging us for services you accept these Terms.
          </Para>
          <Para>
            Specific engagements are governed by a separate Master Services Agreement (MSA) and Statement of Work
            (SOW). Where those documents conflict with this page, the MSA and SOW prevail.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>2. Services</SectionTitle>
          <Para>
            Afrigentic designs, builds, deploys, and supports AI agents and automation systems for businesses.
            Information on this site is provided for general guidance and does not constitute a binding offer.
            Specific deliverables, timelines, and pricing are defined in a signed SOW.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>3. Use of the Website</SectionTitle>
          <Bullets
            items={[
              'Do not attempt to disrupt, reverse-engineer, or gain unauthorised access to the site or its infrastructure.',
              'Do not scrape, mirror, or reuse content without written permission.',
              'Do not submit unlawful, infringing, or malicious content via forms or email.',
            ]}
          />
        </section>

        <section className="mb-10">
          <SectionTitle>4. Intellectual Property</SectionTitle>
          <Para>
            All site content, copy, design, logos, code samples, is owned by Afrigentic or its licensors and
            protected under Kenyan and international IP law. You may not copy, redistribute, or create derivative works
            without written consent.
          </Para>
          <Para>
            For client engagements, IP ownership of delivered work is defined in the SOW. Afrigentic retains rights to
            its pre-existing components, frameworks, prompts, and tooling unless explicitly transferred in writing.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>5. Confidentiality</SectionTitle>
          <Para>
            Information you share when scoping or running an engagement is treated as confidential. We will not
            disclose it except to staff, sub-processors, or advisors who need it to deliver the work, all bound by
            confidentiality obligations.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>6. AI &amp; Agent Outputs, Important Notice</SectionTitle>
          <Para>
            AI agents we build can produce errors, omissions, or outputs that are inaccurate, biased, or unsuitable for
            a given decision. We design with reasonable safeguards, evaluation, and human-in-the-loop controls where
            relevant, but no AI system is perfect.
          </Para>
          <Para>
            You are responsible for: (a) reviewing outputs before they drive consequential decisions; (b) keeping
            humans in the loop where laws, regulations, or your own policies require it; (c) ensuring data you feed
            into agents is lawful for you to share. Specific liability allocations are set in the MSA/SOW.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>7. Payment</SectionTitle>
          <Para>
            Fees, currency, invoicing schedule, and acceptable payment methods are set in the SOW. Invoices issued via
            eTIMS are due in line with the SOW. Late payment may trigger suspension of work and statutory interest.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>8. Warranties &amp; Disclaimers</SectionTitle>
          <Para>
            The website is provided "as is" without warranties of any kind, express or implied. We do not warrant that
            the site will be uninterrupted, error-free, or free of harmful components.
          </Para>
          <Para>
            For services, the warranties given are those expressly set out in the MSA/SOW. All other warranties, to
            the extent permitted by Kenyan law, are excluded.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>9. Limitation of Liability</SectionTitle>
          <Para>
            To the maximum extent permitted by law, Afrigentic shall not be liable for indirect, incidental, special,
            consequential, or punitive damages, lost profits, lost data, or loss of goodwill arising out of your use
            of the site. Liability caps for services are set in the MSA. Nothing in these Terms limits liability that
            cannot be excluded by Kenyan law.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>10. Indemnity</SectionTitle>
          <Para>
            You agree to indemnify Afrigentic against third-party claims arising from your unlawful use of the site or
            your breach of these Terms.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>11. Termination</SectionTitle>
          <Para>
            We may suspend or terminate access to the site at any time, with or without notice, for breach of these
            Terms. Termination of client engagements is governed by the MSA.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>12. Governing Law &amp; Jurisdiction</SectionTitle>
          <Para>
            These Terms are governed by the laws of the Republic of Kenya. The courts of Nairobi have exclusive
            jurisdiction over any dispute, subject to any arbitration clause in the MSA.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>13. Changes</SectionTitle>
          <Para>
            We may revise these Terms. Material changes will be flagged on this page with a new "Last updated" date.
            Continued use of the site after changes means you accept them.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>14. Contact</SectionTitle>
          <Para>Questions about these Terms:</Para>
          <p className="mb-2 text-sm text-foreground">
            Email:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-strong hover:text-brand-orange-light underline">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-sm text-muted-foreground">
            Digital Autonomous Teams and Employees<br />
            trading as Afrigentic<br />
            Nairobi, Kenya
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;

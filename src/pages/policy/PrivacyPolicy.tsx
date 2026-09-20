import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../../config/contacts';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-semibold mb-4 text-foreground">{children}</h2>
);

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-base font-semibold mb-2 text-foreground/90">{children}</h3>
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

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-muted text-foreground font-sans">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="font-mono text-xs tracking-[3px] uppercase text-primary-strong hover:text-brand-orange-light transition-colors">
          ← Afrigentic
        </Link>
        <h1 className="text-4xl font-extrabold mt-6 mb-2 tracking-tight">Privacy Policy</h1>
        <p className="mb-12 text-xs font-mono uppercase tracking-[2px] text-muted-foreground/70">Last updated: June 2, 2026</p>

        <section className="mb-10">
          <SectionTitle>1. Introduction</SectionTitle>
          <Para>
            Afrigentic Ltd ("Afrigentic", "we", "us", "our") builds custom AI agents and automation systems for
            businesses. This Privacy Policy explains how we collect, use, disclose, and safeguard information when
            you visit our website or engage us for services (the "Service").
          </Para>
          <Para>
            This policy is written to comply with the Kenya Data Protection Act, 2019 and to align with the principles
            of the GDPR where applicable to clients and visitors outside Kenya.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>2. Information We Collect</SectionTitle>
          <SubTitle>2.1 Information you provide</SubTitle>
          <Bullets
            items={[
              'Name, business name, role, and contact details (email, phone) you submit via forms or in correspondence.',
              'Briefs, requirements, sample data, or attachments shared during scoping and delivery.',
              'Payment and billing details (handled by our processors; we do not store full card numbers).',
            ]}
          />
          <SubTitle>2.2 Information collected automatically</SubTitle>
          <Bullets
            items={[
              'Device and browser data (IP address, user agent, language).',
              'Aggregate usage data such as pages viewed and referring source, used to improve the site.',
            ]}
          />
          <SubTitle>2.3 Information from third parties</SubTitle>
          <Para>
            Where you reach us through LinkedIn, email providers, or scheduling tools, those platforms may share basic
            profile or contact data with us in line with their own policies.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>3. Lawful Basis for Processing</SectionTitle>
          <Bullets
            items={[
              <><strong className="text-foreground">Consent</strong>, where you explicitly agree, e.g. newsletter sign-up.</>,
              <><strong className="text-foreground">Contract</strong>, to scope, deliver, support, and bill engagements.</>,
              <><strong className="text-foreground">Legitimate interest</strong>, to run, secure, and improve our business.</>,
              <><strong className="text-foreground">Legal obligation</strong>, tax, accounting, regulatory record-keeping.</>,
            ]}
          />
        </section>

        <section className="mb-10">
          <SectionTitle>4. How We Use Information</SectionTitle>
          <Bullets
            items={[
              'Respond to enquiries and prepare proposals.',
              'Deliver, support, and improve agreed services.',
              'Send service updates, contract notices, and invoices.',
              'Send marketing communications (only with consent; opt out any time).',
              'Maintain security, prevent abuse, comply with law.',
            ]}
          />
        </section>

        <section className="mb-10">
          <SectionTitle>5. Client Data &amp; Confidentiality</SectionTitle>
          <Para>
            When you engage Afrigentic to build an agent or automation, we may process data on your behalf as a
            <em> data processor </em>under your instructions. We treat that data as confidential, restrict access to
            assigned engineers, and only use it for the agreed scope. Data-processing addenda are available on request
            for regulated industries.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>6. Sharing of Information</SectionTitle>
          <Bullets
            items={[
              'Vetted sub-processors and infrastructure providers (e.g. cloud hosting, email delivery, payments) under written agreements.',
              'Professional advisors (lawyers, accountants) bound by confidentiality.',
              'Authorities where required by Kenyan law or valid legal process.',
            ]}
          />
          <Para>We do not sell personal information.</Para>
        </section>

        <section className="mb-10">
          <SectionTitle>7. International Transfers</SectionTitle>
          <Para>
            Some of our tools and sub-processors operate outside Kenya. Where data leaves Kenya we rely on adequacy
            decisions, standard contractual clauses, or your explicit consent, as required by the Data Protection Act.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>8. Data Retention</SectionTitle>
          <Para>
            We keep personal data only as long as necessary for the purposes described, or as required by Kenyan tax,
            accounting, and statutory record-keeping rules. Project data is deleted or returned at the end of the
            engagement on written request, subject to backup-cycle constraints.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>9. Your Rights</SectionTitle>
          <Bullets
            items={[
              'Access the personal data we hold about you.',
              'Request correction of inaccurate data.',
              'Request deletion ("right to be forgotten") where lawful.',
              'Object to or restrict certain processing.',
              'Withdraw consent at any time where consent is the basis.',
              'Lodge a complaint with the Office of the Data Protection Commissioner (Kenya).',
            ]}
          />
          <Para>
            To exercise any right, email us at the address below. We respond within the statutory timeframe.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>10. Security</SectionTitle>
          <Para>
            We use encryption in transit, access controls, principle-of-least-privilege, and routine review of our
            sub-processors. No system is perfectly secure; if we ever detect a personal-data breach affecting you,
            we will notify you and the Office of the Data Protection Commissioner as required by law.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>11. Cookies</SectionTitle>
          <Para>
            We use a small number of strictly-necessary cookies to run the site, and aggregate analytics to understand
            traffic. You can disable cookies in your browser; the site will still work.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>12. Children</SectionTitle>
          <Para>
            Our Service is intended for businesses. We do not knowingly collect data from anyone under 18. If you
            believe a child has shared data with us, contact us and we will delete it.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>13. Changes</SectionTitle>
          <Para>
            We may update this policy. Material changes will be flagged on this page with a new "Last updated" date.
          </Para>
        </section>

        <section className="mb-10">
          <SectionTitle>14. Contact</SectionTitle>
          <Para>
            Questions or data-rights requests:
          </Para>
          <p className="mb-2 text-sm text-foreground">
            Email:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-strong hover:text-brand-orange-light underline">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-sm text-muted-foreground">
            Afrigentic Ltd<br />
            Nairobi, Kenya
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

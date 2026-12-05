import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { CONTACT_EMAIL, MAILTO } from '@/config/contacts';

export default function Privacy() {
  usePageMeta(
    'Privacy policy',
    'How Afrigentic collects, uses, shares and protects personal information, in line with the Kenya Data Protection Act, 2019.',
  );
  return (
    <article className="legal" aria-labelledby="legal-h">
      <div className="wrap">
        <div className="legal__in">
          <header className="legal__head">
            <h1 id="legal-h">Privacy policy</h1>
            <p className="legal__date">Last updated: June 2, 2026</p>
          </header>

          <section>
            <h2>1. Introduction</h2>
            <p>
              Digital Autonomous Teams and Employees, trading as Afrigentic ("Afrigentic", "we", "us", "our"), builds custom AI agents and automation systems for
              businesses. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you
              visit our website or engage us for services (the "Service").
            </p>
            <p>
              This policy is written to comply with the Kenya Data Protection Act, 2019 and to align with the principles
              of the GDPR where applicable to clients and visitors outside Kenya.
            </p>
          </section>

          <section>
            <h2>2. Information we collect</h2>
            <h3>2.1 Information you provide</h3>
            <ul>
              <li>Name, business name, role, and contact details (email, phone) you submit via forms or in correspondence.</li>
              <li>Briefs, requirements, sample data, or attachments shared during scoping and delivery.</li>
              <li>Payment and billing details (handled by our processors; we do not store full card numbers).</li>
            </ul>
            <h3>2.2 Information collected automatically</h3>
            <ul>
              <li>Device and browser data (IP address, user agent, language).</li>
              <li>Aggregate usage data such as pages viewed and referring source, used to improve the site.</li>
            </ul>
            <h3>2.3 Information from third parties</h3>
            <p>
              Where you reach us through LinkedIn, email providers, or scheduling tools, those platforms may share basic
              profile or contact data with us in line with their own policies.
            </p>
          </section>

          <section>
            <h2>3. Lawful basis for processing</h2>
            <ul>
              <li><strong>Consent</strong>, where you explicitly agree, e.g. newsletter sign-up.</li>
              <li><strong>Contract</strong>, to scope, deliver, support, and bill engagements.</li>
              <li><strong>Legitimate interest</strong>, to run, secure, and improve our business.</li>
              <li><strong>Legal obligation</strong>, tax, accounting, regulatory record-keeping.</li>
            </ul>
          </section>

          <section>
            <h2>4. How we use information</h2>
            <ul>
              <li>Respond to enquiries and prepare proposals.</li>
              <li>Deliver, support, and improve agreed services.</li>
              <li>Send service updates, contract notices, and invoices.</li>
              <li>Send marketing communications (only with consent; opt out any time).</li>
              <li>Maintain security, prevent abuse, comply with law.</li>
            </ul>
          </section>

          <section>
            <h2>5. Client data and confidentiality</h2>
            <p>
              When you engage Afrigentic to build an agent or automation, we may process data on your behalf as
              a <em>data processor</em> under your instructions. We treat that data as confidential, restrict access to
              assigned engineers, and only use it for the agreed scope. Data-processing addenda are available on request
              for regulated industries.
            </p>
          </section>

          <section>
            <h2>6. Sharing of information</h2>
            <ul>
              <li>Vetted sub-processors and infrastructure providers (e.g. cloud hosting, email delivery, payments) under written agreements.</li>
              <li>Professional advisors (lawyers, accountants) bound by confidentiality.</li>
              <li>Authorities where required by Kenyan law or valid legal process.</li>
            </ul>
            <p>We do not sell personal information.</p>
          </section>

          <section>
            <h2>7. International transfers</h2>
            <p>
              Some of our tools and sub-processors operate outside Kenya. Where data leaves Kenya we rely on adequacy
              decisions, standard contractual clauses, or your explicit consent, as required by the Data Protection Act.
            </p>
          </section>

          <section>
            <h2>8. Data retention</h2>
            <p>
              We keep personal data only as long as necessary for the purposes described, or as required by Kenyan tax,
              accounting, and statutory record-keeping rules. Project data is deleted or returned at the end of the
              engagement on written request, subject to backup-cycle constraints.
            </p>
          </section>

          <section>
            <h2>9. Your rights</h2>
            <ul>
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion ("right to be forgotten") where lawful.</li>
              <li>Object to or restrict certain processing.</li>
              <li>Withdraw consent at any time where consent is the basis.</li>
              <li>Lodge a complaint with the Office of the Data Protection Commissioner (Kenya).</li>
            </ul>
            <p>To exercise any right, email us at the address below. We respond within the statutory timeframe.</p>
          </section>

          <section>
            <h2>10. Security</h2>
            <p>
              We use encryption in transit, access controls, principle-of-least-privilege, and routine review of our
              sub-processors. No system is perfectly secure; if we ever detect a personal-data breach affecting you, we
              will notify you and the Office of the Data Protection Commissioner as required by law.
            </p>
          </section>

          <section>
            <h2>11. Cookies</h2>
            <p>
              We use a small number of strictly-necessary cookies to run the site, and aggregate analytics to understand
              traffic. You can disable cookies in your browser; the site will still work.
            </p>
          </section>

          <section>
            <h2>12. Children</h2>
            <p>
              Our Service is intended for businesses. We do not knowingly collect data from anyone under 18. If you
              believe a child has shared data with us, contact us and we will delete it.
            </p>
          </section>

          <section>
            <h2>13. Changes</h2>
            <p>We may update this policy. Material changes will be flagged on this page with a new "Last updated" date.</p>
          </section>

          <section>
            <h2>14. Contact</h2>
            <p>Questions or data-rights requests:</p>
            <p>Email: <a href={MAILTO}>{CONTACT_EMAIL}</a></p>
            <p>Digital Autonomous Teams and Employees<br />trading as Afrigentic<br />Nairobi, Kenya</p>
          </section>

          <p className="legal__also">See also our <Link to="/terms-and-conditions">terms of service</Link>.</p>
        </div>
      </div>
    </article>
  );
}

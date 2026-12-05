import { Link } from 'react-router-dom';
import { usePageMeta } from '@/lib/usePageMeta';
import { CONTACT_EMAIL, MAILTO } from '@/config/contacts';

export default function Terms() {
  usePageMeta(
    'Terms of service',
    'The terms that govern use of the Afrigentic website and engagements with Afrigentic, governed by the laws of Kenya.',
  );
  return (
    <article className="legal" aria-labelledby="legal-h">
      <div className="wrap">
        <div className="legal__in">
          <header className="legal__head">
            <h1 id="legal-h">Terms of service</h1>
            <p className="legal__date">Last updated: June 2, 2026</p>
          </header>

          <section>
            <h2>1. Introduction</h2>
            <p>
              These Terms govern your use of the Afrigentic website at this domain and any engagement with Digital
              Autonomous Teams and Employees, trading as Afrigentic ("Afrigentic", "we", "us", "our"), a private limited
              company registered in Kenya. By using the site or engaging us for services you accept these Terms.
            </p>
            <p>
              Specific engagements are governed by a separate Master Services Agreement (MSA) and Statement of Work
              (SOW). Where those documents conflict with this page, the MSA and SOW prevail.
            </p>
          </section>

          <section>
            <h2>2. Services</h2>
            <p>
              Afrigentic designs, builds, deploys, and supports AI agents and automation systems for businesses.
              Information on this site is provided for general guidance and does not constitute a binding offer.
              Specific deliverables, timelines, and pricing are defined in a signed SOW.
            </p>
          </section>

          <section>
            <h2>3. Use of the website</h2>
            <ul>
              <li>Do not attempt to disrupt, reverse-engineer, or gain unauthorised access to the site or its infrastructure.</li>
              <li>Do not scrape, mirror, or reuse content without written permission.</li>
              <li>Do not submit unlawful, infringing, or malicious content via forms or email.</li>
            </ul>
          </section>

          <section>
            <h2>4. Intellectual property</h2>
            <p>
              All site content, copy, design, logos, code samples, is owned by Afrigentic or its licensors and protected
              under Kenyan and international IP law. You may not copy, redistribute, or create derivative works without
              written consent.
            </p>
            <p>
              For client engagements, IP ownership of delivered work is defined in the SOW. Afrigentic retains rights to
              its pre-existing components, frameworks, prompts, and tooling unless explicitly transferred in writing.
            </p>
          </section>

          <section>
            <h2>5. Confidentiality</h2>
            <p>
              Information you share when scoping or running an engagement is treated as confidential. We will not
              disclose it except to staff, sub-processors, or advisors who need it to deliver the work, all bound by
              confidentiality obligations.
            </p>
          </section>

          <section>
            <h2>6. AI and agent outputs: important notice</h2>
            <p>
              AI agents we build can produce errors, omissions, or outputs that are inaccurate, biased, or unsuitable for
              a given decision. We design with reasonable safeguards, evaluation, and human-in-the-loop controls where
              relevant, but no AI system is perfect.
            </p>
            <p>
              You are responsible for: (a) reviewing outputs before they drive consequential decisions; (b) keeping
              humans in the loop where laws, regulations, or your own policies require it; (c) ensuring data you feed
              into agents is lawful for you to share. Specific liability allocations are set in the MSA/SOW.
            </p>
          </section>

          <section>
            <h2>7. Payment</h2>
            <p>
              Fees, currency, invoicing schedule, and acceptable payment methods are set in the SOW. Invoices issued via
              eTIMS are due in line with the SOW. Late payment may trigger suspension of work and statutory interest.
            </p>
          </section>

          <section>
            <h2>8. Warranties and disclaimers</h2>
            <p>
              The website is provided "as is" without warranties of any kind, express or implied. We do not warrant that
              the site will be uninterrupted, error-free, or free of harmful components.
            </p>
            <p>
              For services, the warranties given are those expressly set out in the MSA/SOW. All other warranties, to the
              extent permitted by Kenyan law, are excluded.
            </p>
          </section>

          <section>
            <h2>9. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, Afrigentic shall not be liable for indirect, incidental, special,
              consequential, or punitive damages, lost profits, lost data, or loss of goodwill arising out of your use of
              the site. Liability caps for services are set in the MSA. Nothing in these Terms limits liability that
              cannot be excluded by Kenyan law.
            </p>
          </section>

          <section>
            <h2>10. Indemnity</h2>
            <p>
              You agree to indemnify Afrigentic against third-party claims arising from your unlawful use of the site or
              your breach of these Terms.
            </p>
          </section>

          <section>
            <h2>11. Termination</h2>
            <p>
              We may suspend or terminate access to the site at any time, with or without notice, for breach of these
              Terms. Termination of client engagements is governed by the MSA.
            </p>
          </section>

          <section>
            <h2>12. Governing law and jurisdiction</h2>
            <p>
              These Terms are governed by the laws of the Republic of Kenya. The courts of Nairobi have exclusive
              jurisdiction over any dispute, subject to any arbitration clause in the MSA.
            </p>
          </section>

          <section>
            <h2>13. Changes</h2>
            <p>
              We may revise these Terms. Material changes will be flagged on this page with a new "Last updated" date.
              Continued use of the site after changes means you accept them.
            </p>
          </section>

          <section>
            <h2>14. Contact</h2>
            <p>Questions about these Terms:</p>
            <p>Email: <a href={MAILTO}>{CONTACT_EMAIL}</a></p>
            <p>Digital Autonomous Teams and Employees<br />trading as Afrigentic<br />Nairobi, Kenya</p>
          </section>

          <p className="legal__also">See also our <Link to="/policy">privacy policy</Link>.</p>
        </div>
      </div>
    </article>
  );
}

import LegalPage from '@/pages/LegalPage';
import { site } from '@/data/site';

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      eyebrow="Legal"
      updated="22 December 2026"
      intro="These terms outline the agreement between us regarding the use of this website and the psychological services I provide."
      sections={[
        {
          heading: 'Use of this website',
          body: (
            <>
              <p>
                This website is provided for informational and educational purposes only. By accessing
                it, you agree to use it lawfully and not to misuse any content. Content may not be
                reproduced without permission.
              </p>
              <p>
              The blog and other materials are not a substitute for counselling and should
                not be relied upon as such.
              </p>
            </>
          ),
        },
        {
          heading: 'Therapeutic services',
          body: (
            <>
              <p>Engaging in therapy constitutes an agreement to the following:</p>
              <ul>
                <li>Individual counselling sessions are 50 minutes; couples counselling sessions are 90 minutes.</li>
                <li>Career counselling supports career exploration, decision-making and guidance. It does not include job placement or recruitment.</li>
                <li>Online counselling is available to clients within India. In-person counselling is available in Ahmedabad, Gujarat.</li>
                <li>Services are currently intended for adults and young adults aged 18–40; services are not offered to minors or people outside this age range.</li>
                <li>Counselling is collaborative, and outcomes cannot be guaranteed.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Fees and payment',
          body: (
            <>
              <p>
                Individual counselling costs ₹1,000 per 50-minute session. Couples counselling costs ₹2,000 per 90-minute session. Career counselling costs ₹1,000 per session.
              </p>
              <p>Full payment is required in advance to confirm an appointment. Online payment details will be provided when booking. Eligible students may receive a 20% concession, subject to verification. Packages are planned; package prices and discounts will be shared once confirmed.</p>
            </>
          ),
        },
        {
          heading: 'Cancellations and rescheduling',
          body: (
            <p>
              At least 24 hours’ notice is required for cancellations or rescheduling. Cancellations made
              with less than 24 hours’ notice and missed sessions may be non-refundable. If the
              practitioner cancels, clients will be offered rescheduling or a full refund.
            </p>
          ),
        },
        {
          heading: 'Confidentiality',
          body: (
            <p>
              All sessions are confidential within the limits described in the Privacy Policy and
              professional guidelines. This will be discussed in full during our first session.
            </p>
          ),
        },
        {
          heading: 'Professional conduct',
          body: (
            <p>
              If you have a concern about our work together, you are welcome to raise it directly with
              me so that we can discuss it.
            </p>
          ),
        },
        {
          heading: 'Changes to these terms',
          body: (
            <p>
              These terms may be updated from time to time. The most current version will always be
              available on this page, with the updated date shown above.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              For any questions about these terms, please contact me at{' '}
              <a href={`mailto:${site.email}`} className="link-quiet">{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}

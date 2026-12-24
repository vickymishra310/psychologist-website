import LegalPage from '@/pages/LegalPage';
import { site } from '@/data/site';

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      eyebrow="Legal"
      updated="22 December 2026"
      intro="These terms explain website use and direct clients to the Client Policies & Guidelines for counselling arrangements."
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
                <li>Each counselling session lasts approximately 50 minutes unless otherwise communicated.</li>
                <li>Career counselling supports career exploration, decision-making and guidance. It does not include job placement or recruitment.</li>
                <li>Online counselling enquiries are welcome from clients in India and internationally. Availability and suitability are confirmed based on the client’s location before booking. In-person counselling is available in Ahmedabad, Gujarat.</li>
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
                Session fees and package details are shared before booking. Payment is required to confirm an appointment. Any applicable therapy package is valid for six months from purchase and is non-transferable.
              </p>
              <p>A 15% student discount is available to students under 21 with a valid student ID. A government-issued ID may also be requested for age verification, where applicable. The discount cannot be applied retrospectively if required documents are not submitted before payment.</p>
            </>
          ),
        },
        {
          heading: 'Cancellations and rescheduling',
          body: (
            <p>
              Please provide at least 12 hours’ notice to cancel or reschedule. Requests made less than 12 hours before the appointment and missed sessions without prior notice are considered a completed session and are non-refundable. If the practitioner needs to reschedule because of unforeseen circumstances, an alternative appointment will be offered at the earliest mutually convenient time.
            </p>
          ),
        },
        {
          heading: 'Confidentiality',
          body: (
            <p>
              Please review the <a href="/client-policies" className="link-quiet">Client Policies &amp; Guidelines</a> for confidentiality limits, session expectations, communication, and other counselling policies.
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

import LegalPage from '@/pages/LegalPage';

export default function ClientPolicies() {
  return (
    <LegalPage
      title="Client Policies & Guidelines"
      eyebrow="Before counselling"
      updated="22 December 2026"
      intro="These guidelines explain what to expect around confidentiality, sessions, appointments, payment, communication, and your participation in counselling. Please ask if anything is unclear."
      sections={[
        {
          heading: 'Confidentiality',
          body: (
            <>
              <p>Your privacy is a priority. Everything shared during therapy remains confidential and is not disclosed without your consent. Confidentiality may be limited only when:</p>
              <ul>
                <li>There is a risk of serious harm to yourself or another person.</li>
                <li>Disclosure is required by law or a court order.</li>
                <li>There are concerns regarding abuse or neglect where reporting is legally required.</li>
              </ul>
              <p>Whenever possible, confidentiality limits will be discussed with you before any necessary disclosure.</p>
            </>
          ),
        },
        {
          heading: 'Therapy sessions',
          body: (
            <ul>
              <li>Each session lasts approximately 50 minutes unless otherwise communicated.</li>
              <li>Please join on time to make the best use of your scheduled appointment.</li>
              <li>If you join late, the session will still end at the scheduled time to respect subsequent appointments.</li>
              <li>Therapy is collaborative, and your active participation contributes significantly to its effectiveness.</li>
            </ul>
          ),
        },
        {
          heading: 'Appointments, rescheduling, and cancellation',
          body: (
            <ul>
              <li>Appointments are confirmed only after booking is complete.</li>
              <li>Please provide at least 12 hours’ notice to reschedule or cancel.</li>
              <li>Cancellation or rescheduling requests made less than 12 hours before the session, and missed appointments without prior notice, are considered a completed session and are non-refundable.</li>
              <li>If the practitioner needs to reschedule because of unforeseen circumstances, an alternative appointment will be offered at the earliest mutually convenient time.</li>
            </ul>
          ),
        },
        {
          heading: 'Fees and payment',
          body: (
            <>
              <ul>
                <li>Session fees and package details will be shared before booking.</li>
                <li>Payment is required to confirm your appointment.</li>
                <li>Therapy packages, if applicable, are valid for six months from the date of purchase and are non-transferable.</li>
                <li>A 15% student discount is available for students under 21. A valid student ID is required. A government-issued ID may also be requested for age verification, where applicable.</li>
                <li>The student discount cannot be applied retrospectively if the required documents are not submitted before payment.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Communication and emergencies',
          body: (
            <ul>
              <li>WhatsApp, email, or phone calls may be used only for appointment scheduling or brief administrative communication.</li>
              <li>Therapy-related discussions, interventions, or counselling take place during scheduled sessions.</li>
              <li>I aim to respond within 24–48 working hours, excluding weekends and public holidays.</li>
              <li>Therapy is not an emergency service. If you are experiencing a mental health crisis or are at immediate risk of harm to yourself or others, contact your local emergency services or visit the nearest hospital immediately.</li>
            </ul>
          ),
        },
        {
          heading: 'Scope of therapy',
          body: (
            <p>Therapy is a collaborative process aimed at promoting emotional wellbeing and personal growth. Professional guidance and evidence-based interventions will be provided, but outcomes cannot be guaranteed because they depend on several factors, including active participation and individual circumstances.</p>
          ),
        },
        {
          heading: 'Client responsibilities and consent',
          body: (
            <>
              <p>By beginning therapy, you acknowledge that you have read and understood these policies and agree to:</p>
              <ul>
                <li>Attend sessions with honesty and openness.</li>
                <li>Communicate respectfully and share changes that may affect therapy.</li>
                <li>Take an active role in the therapeutic process and understand that progress may vary from person to person.</li>
                <li>Seek clarification whenever you have questions about therapy or these policies.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Electronic communication',
          body: (
            <p>Email and WhatsApp are intended for scheduling, administrative communication, and sharing resources when appropriate. Please avoid sharing sensitive or crisis-related information through these platforms, as they may not always be secure or monitored continuously.</p>
          ),
        },
        {
          heading: 'Recording and privacy',
          body: (
            <p>Audio, video, or screen recording of therapy sessions is not permitted without prior mutual consent. This helps maintain privacy and confidentiality for both the client and therapist.</p>
          ),
        },
        {
          heading: 'Suitability and referral',
          body: (
            <p>If, at any stage, your concerns would be better addressed by another mental health professional or service, I may discuss a referral to help you receive appropriate care.</p>
          ),
        },
      ]}
    />
  );
}

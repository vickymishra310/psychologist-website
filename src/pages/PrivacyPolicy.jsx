import LegalPage from '@/pages/LegalPage';
import { site } from '@/data/site';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      eyebrow="Legal"
      updated="22 December 2026"
      intro="This policy explains what information the website for Nikitha Choudhary’s practice collects when you make an enquiry, how it is used, and which services handle it. The enquiry form is not a counselling session or a place to share sensitive personal information."
      sections={[
        {
          heading: 'Information collected through the enquiry form',
          body: (
            <>
              <p>The form collects your name, email address, selected service, and consent to be contacted. Phone or WhatsApp number and the short enquiry message are optional.</p>
              <p>Please do not include detailed personal, medical, or other sensitive information in the enquiry message. Enquiry records are used to respond to your enquiry and are not a substitute for confidential counselling records.</p>
            </>
          ),
        },
        {
          heading: 'How the information is used',
          body: (
            <p>The information is used to understand the service you are asking about and respond to your enquiry. It is not used for marketing or as a counselling record.</p>
          ),
        },
        {
          heading: 'Storage and access',
          body: (
            <>
              <p>When you submit the form, the enquiry is sent to Supabase, the database service used by the website. The database is configured to accept submissions from the website without allowing public visitors to read enquiry records.</p>
              <p>The practitioner and people with authorised access to the Supabase project may access the records to manage enquiries. Account access should be limited to people who need it for this purpose.</p>
            </>
          ),
        },
        {
          heading: 'WhatsApp handoff',
          body: (
            <p>After the website saves your enquiry, it opens WhatsApp with a prefilled message containing the details you entered. WhatsApp may receive those details as part of preparing the message. The practice receives the message through WhatsApp only if you review it and press Send. WhatsApp handles information under its own privacy practices.</p>
          ),
        },
        {
          heading: 'Retention and deletion',
          body: (
            <p>Contact enquiries are intended to be kept for up to 90 days and then deleted by a scheduled database cleanup. They are used only to respond to enquiries. This retention period does not describe any separate counselling records.</p>
          ),
        },
        {
          heading: 'Analytics and browser storage',
          body: (
            <p>The website stores your cookie-notice choice in browser local storage and does not currently use optional cookies. Vercel Web Analytics, when enabled for the deployment, does not use cookies according to Vercel. See the <a href="/cookie-policy" className="link-quiet">Cookie Policy</a> for details.</p>
          ),
        },
        {
          heading: 'Privacy requests and contact',
          body: (
            <p>If you want to ask about an enquiry record or request that it be corrected or deleted, contact the practice at <a href={`mailto:${site.email}`} className="link-quiet">{site.email}</a>.</p>
          ),
        },
      ]}
    />
  );
}

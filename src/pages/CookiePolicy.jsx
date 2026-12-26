import LegalPage from '@/pages/LegalPage';
import { site } from '@/data/site';

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie Policy"
      eyebrow="Legal"
      updated="22 December 2026"
      intro="This policy explains the browser storage and analytics currently used by this website."
      sections={[
        {
          heading: 'What are cookies?',
          body: (
            <p>
              Cookies are small text files that websites can save in your browser. This website does
              not currently use optional cookies. It stores your cookie notice selection in browser
              local storage so the notice does not keep appearing after you accept or dismiss it.
            </p>
          ),
        },
        {
          heading: 'Cookies I use',
          body: (
            <>
              <ul>
                <li><strong>Optional cookies:</strong> none are currently used by the website.</li>
                <li><strong>Notice preference:</strong> browser local storage records whether you accepted, dismissed, or saved the notice settings.</li>
                <li><strong>Vercel Web Analytics:</strong> when enabled for the deployment, Vercel says its analytics does not use cookies.</li>
              </ul>
              <p>The site does not currently use advertising cookies or third-party tracking cookies.</p>
            </>
          ),
        },
        {
          heading: 'Managing cookies',
          body: (
            <>
              <p>
                Use the Cookie settings button in the footer to reopen this notice and review the
                current options. You can also delete the saved notice preference or block local storage
                through your browser settings. If local storage is blocked, the notice may appear again
                on a later visit.
              </p>
              <p>
                For guidance on managing cookies in your browser, visit the help section of your browser
                or visit <a href="https://www.aboutcookies.org" className="link-quiet" target="_blank" rel="noopener noreferrer">aboutcookies.org</a>.
              </p>
            </>
          ),
        },
        {
          heading: 'Analytics',
          body: (
            <p>
              Vercel Web Analytics may collect aggregated page-view and device information when it is
              enabled for the deployment. Vercel states that Web Analytics does not use cookies. The
              cookie settings on this site manage the notice preference stored in your browser; they do
              not enable or disable Vercel Web Analytics. See Vercel’s{' '}
              <a href="https://vercel.com/docs/analytics/privacy-policy" className="link-quiet" target="_blank" rel="noopener noreferrer">Analytics privacy information</a>.
            </p>
          ),
        },
        {
          heading: 'Changes to this policy',
          body: (
            <p>
              This Cookie Policy may be updated from time to time. The current version will always be
              available on this page with the updated date shown above.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              For any questions about cookies on this site, please contact me at{' '}
              <a href={`mailto:${site.email}`} className="link-quiet">{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}

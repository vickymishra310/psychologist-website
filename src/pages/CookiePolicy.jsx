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
              not currently set cookies or load an analytics script. The cookie notice uses browser
              local storage to remember that you dismissed it; this value stays on your device.
            </p>
          ),
        },
        {
          heading: 'Cookies I use',
          body: (
            <>
              <ul>
                <li><strong>Cookies:</strong> none are currently set by the website.</li>
                <li><strong>Notice preference:</strong> a single local-storage value records whether you dismissed the cookie notice.</li>
                <li><strong>Analytics:</strong> no analytics script is currently included in the website code.</li>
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
                You can delete the saved notice preference or block local storage through your browser
                settings. The website pages and contact links can still be used if local storage is
                blocked; the notice may appear again on a later visit.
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
              Vercel Web Analytics is not currently integrated in this website’s source code. If it is
              added later, this policy should be updated to describe the data collected and how visitors
              can manage that choice before analytics is enabled.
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

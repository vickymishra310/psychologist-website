import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Settings2, X } from 'lucide-react';

const PREFERENCE_KEY = 'site-cookie-preference-v2';
const OPEN_SETTINGS_EVENT = 'site:open-cookie-settings';

function hasSavedPreference() {
  try {
    return window.localStorage.getItem(PREFERENCE_KEY) !== null;
  } catch {
    return false;
  }
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(() => !hasSavedPreference());
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      setVisible(true);
      setEditing(true);
    };

    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  const savePreference = (choice) => {
    try {
      window.localStorage.setItem(PREFERENCE_KEY, choice);
    } catch {
      // The panel can still close for this visit if storage is unavailable.
    }
    setVisible(false);
    setEditing(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie notice and settings"
      className="fixed inset-x-4 bottom-24 z-[60] mx-auto flex max-h-[min(80vh,38rem)] max-w-3xl flex-col gap-4 overflow-y-auto rounded-3xl bg-cream-50 p-5 shadow-lift ring-1 ring-ink-900/10 sm:inset-x-6 sm:gap-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-lg text-ink-900">
            {editing ? 'Cookie settings' : 'Cookie notice'}
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-700">
            This site stores your notice preference in browser storage. It does not currently use optional cookies.{' '}
            <Link to="/cookie-policy" className="link-quiet">Read the Cookie Policy</Link>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => savePreference('dismissed')}
          aria-label="Dismiss cookie notice"
          className="rounded-full p-2 text-ink-700 transition-colors hover:bg-sage-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {editing && (
        <div className="rounded-2xl bg-cream-100 p-4 ring-1 ring-ink-900/10">
          <h3 className="text-sm font-semibold text-ink-900">Your current settings</h3>
          <ul className="mt-3 flex flex-col gap-3 text-sm text-ink-700">
            <li>
              <span className="font-medium text-ink-900">Essential browser storage</span>
              <span className="ml-2 rounded-full bg-sage-100 px-2 py-0.5 text-xs font-medium text-sage-800">Always active</span>
              <p className="mt-1 leading-relaxed">Remembers whether you accepted or dismissed this notice. The site needs this to save your choice.</p>
            </li>
            <li>
              <span className="font-medium text-ink-900">Optional cookies</span>
              <p className="mt-1 leading-relaxed">None are currently used by this site.</p>
            </li>
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => savePreference('dismissed')}
          className="inline-flex items-center justify-center rounded-full border border-ink-900/15 px-4 py-2.5 text-sm font-medium text-ink-800 transition-colors hover:bg-cream-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
        >
          Dismiss
        </button>
        {editing ? (
          <button
            type="button"
            onClick={() => savePreference('saved')}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sage-600 px-4 py-2.5 text-sm font-medium text-sage-800 transition-colors hover:bg-sage-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            Save settings
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sage-600 px-4 py-2.5 text-sm font-medium text-sage-800 transition-colors hover:bg-sage-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            Edit cookies
          </button>
        )}
        <button
          type="button"
          onClick={() => savePreference('accepted')}
          className="inline-flex items-center justify-center rounded-full bg-sage-500 px-5 py-2.5 text-sm font-medium text-cream-50 transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}

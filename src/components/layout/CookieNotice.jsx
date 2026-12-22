import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const NOTICE_KEY = 'site-cookie-notice-dismissed-v1';

function wasDismissed() {
  try {
    return window.localStorage.getItem(NOTICE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(() => !wasDismissed());

  const dismiss = () => {
    try {
      window.localStorage.setItem(NOTICE_KEY, 'true');
    } catch {
      // The notice still closes for this visit when storage is unavailable.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-24 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-3xl bg-cream-50 p-5 shadow-lift ring-1 ring-ink-900/10 sm:inset-x-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-lg text-ink-900">Cookie notice</h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-700">
            The current site code does not set cookies or load an analytics script. We save this notice choice in your browser’s local storage.{' '}
            <Link to="/cookie-policy" className="link-quiet">Read the Cookie Policy</Link>.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="inline-flex flex-shrink-0 items-center justify-center gap-2 self-end rounded-full bg-sage-500 px-5 py-2.5 text-sm font-medium text-cream-50 transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2 sm:self-auto"
      >
        <X className="h-4 w-4" aria-hidden="true" />
        Dismiss
      </button>
    </aside>
  );
}

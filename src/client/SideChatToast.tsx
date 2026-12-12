/** Failure toast for side-chat creation and quote insertion. */
import { useEffect, useSyncExternalStore, type ReactElement } from 'react';
import css from './guide.module.css';
import { sideChatNotices } from './notices.ts';

/**
 * Render the latest notice and dismiss it after a short timeout.
 * @returns the toast, or null when there is no notice.
 */
export function SideChatToast(): ReactElement | null {
  const notice = useSyncExternalStore(sideChatNotices.subscribe, sideChatNotices.getSnapshot);
  useEffect(() => {
    if (notice === null) return;
    const timer = window.setTimeout(() => { sideChatNotices.dismiss(); }, 4200);
    return () => { window.clearTimeout(timer); };
  }, [notice]);
  if (notice === null) return null;
  return (
    <div key={notice.serial} className={css.sideChatToast} role='status' aria-live='polite'>
      {notice.text}
    </div>
  );
}

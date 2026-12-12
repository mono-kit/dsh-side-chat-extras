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
    const timer = window.setTimeout(() => { sideChatNotices.dismiss(); }, notice.action === undefined ? 4200 : 9000);
    return () => { window.clearTimeout(timer); };
  }, [notice]);
  if (notice === null) return null;
  return (
    <div key={notice.serial} className={css.sideChatToast} role='alert' aria-live='assertive'>
      <span className={css.sideChatToastText}>{notice.text}</span>
      {notice.action === undefined ? null : (
        <button type='button' className={css.sideChatToastAction} onClick={() => { notice.action?.onClick(); }}>
          {notice.action.label}
        </button>
      )}
    </div>
  );
}

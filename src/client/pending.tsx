/** Loading tab shown immediately while the Host creates the side conversation. */
import type { ReactElement } from 'react';
import css from './guide.module.css';

/** Injected loading copy for the tab body and title. */
export interface SideChatPendingProps {
  /** Localized loading status. */
  readonly label: string;
}

/**
 * Render the pending body: one spinner and the localized status.
 * @param props - injected loading copy.
 * @returns the loading state.
 */
export function SideChatPendingBody({ label }: SideChatPendingProps): ReactElement {
  return (
    <div className={css.pendingBody} role='status' aria-live='polite'>
      <span className={css.pendingSpinner} aria-hidden='true' />
      <p className={css.pendingText}>{label}</p>
    </div>
  );
}

/**
 * Render the pending tab title with its own spinner.
 * @param props - injected loading copy.
 * @returns the chip content.
 */
export function SideChatPendingTitle({ label }: SideChatPendingProps): ReactElement {
  return (
    <span className={css.pendingTitle}>
      <span className={css.pendingSpinner} aria-hidden='true' />
      <span className={css.pendingText}>{label}</span>
    </span>
  );
}

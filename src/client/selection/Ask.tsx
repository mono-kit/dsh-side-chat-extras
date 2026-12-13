/** Selection action offering the shipped Quote action plus Ask sidechat. */
import { useState, useSyncExternalStore, type ReactElement } from 'react';
import type { PropsRuntime } from '../../../types';
import css from './selection.module.css';
import type { SideChatSettingsStore } from '../settings/store.ts';

/** Ask-specific copy and fork action injected into the selection surface. */
export interface AskSideChatInjected {
  /** Label of the shipped Quote text action. */
  readonly quoteLabel: string;
  /** Label of the new Ask sidechat action. */
  readonly askLabel: string;
  /** Whether this source Session may ask side chat (main conversations only). */
  readonly canAsk: boolean;
  /** Live settings mirror; the Ask toggle hides the action when disabled. */
  readonly settings: SideChatSettingsStore;
  /**
   * Fork a side chat from this selection's source and leave the text in its composer.
   * @param text - selected text.
   * @returns completion of the fork and quote insertion.
   */
  readonly ask: (text: string) => Promise<void>;
}

/** Props of the text-interaction surface registered under the quote slot. */
export type AskSideChatProps = PropsRuntime<'conversation.chat.text-interaction'> & AskSideChatInjected;

/**
 * Render Quote text and Ask sidechat for one selection.
 * @param props - selection surface, source input actions and injected copy.
 * @returns the two action buttons.
 */
export function AskSideChatAction({
  dismiss, readText, clearSelection, inputActions, quoteLabel, askLabel, canAsk, settings, ask,
}: AskSideChatProps): ReactElement {
  const preferences = useSyncExternalStore(settings.subscribe, settings.getSnapshot).values;
  const showAsk = canAsk && preferences.askInSideChat;
  const [busy, setBusy] = useState(false);
  const takeText = (): string | null => {
    const text = readText();
    if (text === null) dismiss();
    return text;
  };
  const quote = (): void => {
    const text = takeText();
    if (text === null) return;
    if (!inputActions.insertQuote(text)) return;
    clearSelection();
    dismiss();
  };
  const askSide = (): void => {
    const text = takeText();
    if (text === null) return;
    setBusy(true);
    clearSelection();
    dismiss();
    void ask(text).finally(() => { setBusy(false); });
  };
  if (!showAsk) {
    return <button type='button' className={css.quoteOnlyAction}
      onPointerDown={event => { event.preventDefault(); }} onClick={quote}>
      {quoteLabel}
    </button>;
  }
  return (
    <div className={css.selectionActions}>
      <button type='button' className={css.selectionAction}
        onPointerDown={event => { event.preventDefault(); }} onClick={quote}>
        {quoteLabel}
      </button>
      <span className={css.selectionDivider} aria-hidden='true' />
      <button type='button' className={css.selectionAction} disabled={busy}
        onPointerDown={event => { event.preventDefault(); }} onClick={askSide}>
        {askLabel}
      </button>
    </div>
  );
}

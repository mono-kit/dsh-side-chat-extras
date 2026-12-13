/** Start-page card that starts one side conversation. */
import { useSyncExternalStore, type ReactElement } from 'react';
import css from '../guide.module.css';
import { SideChatIcon } from './icon.tsx';
import { officialSideChat } from '../official/state.ts';

/** Guide-card face injected by the registering plugin. */
export interface SideChatGuideInjected {
  /** Start a side conversation, or start installing the official plugin when absent. */
  readonly open: () => void;
  /** Whether the current Session can be a side-chat source. */
  readonly canStart: boolean;
  /** Copy for the official-plugin fallback state. */
  readonly installCopy: {
    readonly hint: string
    readonly action: string
    readonly installing: string
    readonly activating: string
    readonly failed: string
  };
}

/** Owner props supplied by the right Sidebar guide plus the injected action and shortcut hook. */
export interface SideChatGuideProps extends SideChatGuideInjected {
  readonly entryId: string;
  readonly kind: string;
  readonly title: string;
  readonly description?: string;
  readonly shortcutKeys?: readonly string[];
}

/** One effective shortcut's keycaps, matching the shipped guide capsules. */
function ShortcutHint({ keys }: { readonly keys: readonly string[] }): ReactElement {
  return (
    <span className={css.keys} aria-hidden='true'>
      {keys.map((key, index) => key === '+'
        ? <kbd key={index} className={css.separator}>+</kbd>
        : <kbd key={index} className={css.key}>{key}</kbd>)}
    </span>
  );
}

/**
 * Render the guide row: one full-width card that starts a side conversation.
 * @param props - resolved title/description, provider kind and the injected action.
 * @returns the card.
 */
export function SideChatGuide({
  title,
  description,
  kind,
  open,
  canStart,
  shortcutKeys,
  installCopy,
}: SideChatGuideProps): ReactElement | null {
  const official = useSyncExternalStore(officialSideChat.subscribe, officialSideChat.getSnapshot);
  const available = official.status === 'available';
  // A blank/subagent/side conversation cannot be a source. The install guide
  // stays visible in that state because it is still useful for the profile.
  if (available && !canStart) return null;
  const busy = official.status === 'installing' || official.status === 'installed';
  const fallbackText = official.status === 'installing'
    ? installCopy.installing
    : official.status === 'installed'
      ? installCopy.activating
      : official.status === 'failed'
        ? official.error ?? installCopy.failed
        : installCopy.hint;
  const shownDescription = available ? description : fallbackText;
  const action = official.status === 'installing'
    ? installCopy.installing
    : official.status === 'installed'
      ? installCopy.activating
      : installCopy.action;
  return (
    <button
      type='button'
      className={css.entry}
      data-sidebar-right-guide-entry={kind}
      disabled={busy}
      aria-label={shownDescription === undefined ? title : `${title} ${shownDescription}`}
      onClick={open}
    >
      <span className={css.icon} aria-hidden='true'>
        <SideChatIcon size={shownDescription === undefined ? 22 : 26} />
      </span>
      <span className={css.text}>
        <span className={css.title}>{title}</span>
        {shownDescription === undefined ? null : <span className={css.description}>{shownDescription}</span>}
      </span>
      {available
        ? shortcutKeys === undefined || shortcutKeys.length === 0 ? null : <ShortcutHint keys={shortcutKeys} />
        : <span className={css.installAction}>{action}</span>}
    </button>
  );
}

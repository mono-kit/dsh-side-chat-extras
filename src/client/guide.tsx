/** Start-page card that starts one side conversation. */
import type { ReactElement } from 'react';
import css from './guide.module.css';
import { SideChatIcon } from './icon.tsx';

/** Guide-card face injected by the registering plugin. */
export interface SideChatGuideInjected {
  /** Start a new side conversation from the guide's Session. */
  readonly open: () => void;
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
  shortcutKeys,
}: SideChatGuideProps): ReactElement {
  return (
    <button
      type='button'
      className={css.entry}
      data-sidebar-right-guide-entry={kind}
      aria-label={description === undefined ? title : `${title} ${description}`}
      onClick={open}
    >
      <span className={css.icon} aria-hidden='true'>
        <SideChatIcon size={description === undefined ? 22 : 26} />
      </span>
      <span className={css.text}>
        <span className={css.title}>{title}</span>
        {description === undefined ? null : <span className={css.description}>{description}</span>}
      </span>
      {shortcutKeys === undefined || shortcutKeys.length === 0 ? null : <ShortcutHint keys={shortcutKeys} />}
    </button>
  );
}

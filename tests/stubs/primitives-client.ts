/** Node-test stub for the browser-provided primitives module. */
import type { ReactElement } from 'react';

/** Render nothing; unit tests only assert registrations, not switch pixels. */
export function Switch(_props: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  disabled?: boolean
  title?: string
  className?: string
  autoFocus?: boolean
  describedBy?: string
}): ReactElement | null {
  return null;
}


/** Minimal menu row stub used while tests only assert registrations. */
export function MenuItemButton(props: {
  children?: unknown
  icon?: unknown
  onSelect?: () => void
}): ReactElement | null {
  void props;
  return null;
}

/** Conversation glyph stub for the closed-sidechat menu rows. */
export function IconQueueOutlineRegular(_props: { size?: number }): ReactElement | null {
  return null;
}


/** Minimal state-dot stub for status-bearing menu rows. */
export function StateDot(_props: { state: string }): ReactElement | null {
  return null;
}


/** Minimal tooltip stub for menu labels. */
export function Tooltip(props: { children?: unknown; label?: unknown }): ReactElement | null {
  void props;
  return null;
}


/** Guide help glyph stub. */
export function IconQuestionOutlineRegular(_props: { size?: number }): ReactElement | null {
  return null;
}

/** Guide open affordance chevron stub. */
export function IconChevronRightOutlineRegular(_props: { size?: number }): ReactElement | null {
  return null;
}

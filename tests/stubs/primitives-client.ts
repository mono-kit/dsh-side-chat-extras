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

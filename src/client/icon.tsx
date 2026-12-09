/** Original side-chat glyph: two conversation bubbles, drawn in the current text color. */
import type { ReactElement } from 'react'

/**
 * @param size - rendered edge length in px; the guide draws it at 22/26.
 * @returns the SVG glyph.
 */
export function SideChatIcon({ size = 22 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.5 7.5h-7A2.5 2.5 0 0 0 4 10v5.5A2.5 2.5 0 0 0 6.5 18H8v3.4c0 .7.8 1 1.3.5l3.9-3.9h.3a2.5 2.5 0 0 0 2.5-2.5V10a2.5 2.5 0 0 0-2.5-2.5Z" />
      <path d="M22.5 16h7a2.5 2.5 0 0 1 2.5 2.5V24a2.5 2.5 0 0 1-2.5 2.5H28v3.4c0 .7-.8 1-1.3.5l-3.9-3.9h-.3a2.5 2.5 0 0 1-2.5-2.5v-5.5A2.5 2.5 0 0 1 22.5 16Z" />
    </svg>
  )
}

/** Start-page card that starts one side conversation. */
import type { ReactElement } from 'react'
import { GUIDE_CSS } from './guide.styles.ts'
import { SideChatIcon } from './icon.tsx'

/** Guide-card face injected by the registering plugin. */
export interface SideChatGuideInjected {
  /** Start a new side conversation from the guide's Session. */
  readonly open: () => void
}

/** Owner props supplied by the right Sidebar guide plus the injected action. */
export interface SideChatGuideProps extends SideChatGuideInjected {
  readonly entryId: string
  readonly kind: string
  readonly title: string
  readonly description?: string
}

/**
 * Render the guide row: one full-width card that starts a side conversation.
 * @param props - resolved title/description, provider kind and the injected action.
 * @returns the card.
 */
export function SideChatGuide({ title, description, kind, open }: SideChatGuideProps): ReactElement {
  return (
    <>
      <style>{GUIDE_CSS}</style>
      <button type="button" className="localDshSideChatGuide"
        data-sidebar-right-guide-entry={kind}
        aria-label={description === undefined ? title : `${title} ${description}`}
        onClick={open}>
        <span className="localDshSideChatGuideIcon" aria-hidden="true"><SideChatIcon size={22} /></span>
        <span className="localDshSideChatGuideText">
          <span className="localDshSideChatGuideTitle">{title}</span>
          {description === undefined
            ? null
            : <span className="localDshSideChatGuideDescription">{description}</span>}
        </span>
      </button>
    </>
  )
}

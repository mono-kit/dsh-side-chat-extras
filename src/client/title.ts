/** Pick the next default title for one source Session. */
import type { SessionsService, SessionSummary } from '../types.ts'
import { defaultSideChatIndex, sideChatTitleForIndex } from '../title.ts'

/**
 * Count the current default-titled side conversations of one source Session and
 * derive the next title. Children created by the official `/side` command carry
 * a different naming scheme and are ignored.
 * @param sessions - client Session list service.
 * @param sourceId - source Session identity.
 * @returns the next default title.
 */
export function nextSideChatTitle(sessions: SessionsService, sourceId: string): string {
  let highest = 0
  for (const summary of Object.values(sessions.list.getSnapshot().byId) as SessionSummary[]) {
    if (String(summary.parentId ?? '') !== sourceId) continue
    if (summary.origin !== 'side') continue
    const index = defaultSideChatIndex(summary.title ?? summary.displayTitle)
    if (index !== undefined && index > highest) highest = index
  }
  return sideChatTitleForIndex(highest + 1)
}

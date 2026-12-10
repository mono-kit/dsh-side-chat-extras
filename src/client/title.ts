/** Pick the next default title for one source Session. */
import type { SessionsService, SessionSummary } from '../types.ts'
import { defaultSideChatIndex, sideChatTitleForIndex } from '../title.ts'

/**
 * Read the highest default-title index among one source Session's side
 * conversations. Children created by the official `/side` command carry a
 * different naming scheme and are ignored.
 * @param sessions - client Session list service.
 * @param sourceId - source Session identity.
 * @returns the highest index, or 0 when none has a default title.
 */
export function nextSideChatIndex(sessions: SessionsService, sourceId: string): number {
  let highest = 0
  for (const summary of Object.values(sessions.list.getSnapshot().byId) as SessionSummary[]) {
    if (String(summary.parentId ?? '') !== sourceId) continue
    if (summary.origin !== 'side') continue
    const index = defaultSideChatIndex(summary.title ?? summary.displayTitle)
    if (index !== undefined && index > highest) highest = index
  }
  return highest
}

/**
 * Derive the next default title for one source Session.
 * @param sessions - client Session list service.
 * @param sourceId - source Session identity.
 * @returns the next default title.
 */
export function nextSideChatTitle(sessions: SessionsService, sourceId: string): string {
  return sideChatTitleForIndex(nextSideChatIndex(sessions, sourceId) + 1)
}

/** Pick the next default title for one source Session. */
import type { SessionsService, SessionSummary } from '../types.ts'
import { defaultSideChatIndex, sideChatTitleForIndex } from '../title.ts'

/**
 * Pick the next default-title index for one source Session. Every open side
 * chat counts, whether or not it already has conversation content; closed tabs
 * do not count. Existing default titles are skipped so a close/rename cannot
 * produce two tabs with the same name.
 * @param sessions - client Session list service.
 * @param openIds - child Session ids of the source's open side chat tabs.
 * @param assigned - default titles assigned by this client but not yet visible in the list.
 * @returns the next one-based index.
 */
export function nextOpenSideChatIndex(
  sessions: SessionsService,
  openIds: readonly string[],
  assigned: ReadonlyMap<string, string> = new Map(),
): number {
  const used = new Set<number>()
  const claimed = new Set<string>()
  const byId = sessions.list.getSnapshot().byId
  for (const id of openIds) {
    const summary = byId[id] as SessionSummary | undefined
    const title = summary?.title ?? summary?.displayTitle ?? assigned.get(id)
    if (title !== undefined) claimed.add(title)
    const index = defaultSideChatIndex(title)
    if (index !== undefined) used.add(index)
  }
  let index = openIds.length + 1
  while (used.has(index) || claimed.has(sideChatTitleForIndex(index))) index += 1
  return index
}

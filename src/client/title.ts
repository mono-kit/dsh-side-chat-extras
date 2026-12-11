/** Pick the next default title for one source Session. */
import type { SessionsService, SessionSummary } from '../types.ts'
import { defaultSideChatIndex, sideChatTitleForIndex } from '../title.ts'

/**
 * Pick the smallest free default-title index among the currently open side
 * chat tabs of one source Session. Closed tabs do not consume an index, and a
 * renamed/auto-titled tab stops counting as a default.
 * @param sessions - client Session list service.
 * @param openIds - child Session ids of the source's open side chat tabs.
 * @param assigned - default titles assigned by this client but not yet visible in the list.
 * @returns the next free one-based index.
 */
export function nextOpenSideChatIndex(
  sessions: SessionsService,
  openIds: readonly string[],
  assigned: ReadonlyMap<string, string> = new Map(),
  hasContent: (id: string) => boolean = () => false,
): number {
  const used = new Set<number>()
  const byId = sessions.list.getSnapshot().byId
  for (const id of openIds) {
    if (hasContent(id)) continue
    const summary = byId[id] as SessionSummary | undefined
    const index = defaultSideChatIndex(summary?.title ?? summary?.displayTitle ?? assigned.get(id))
    if (index !== undefined) used.add(index)
  }
  let index = 1
  while (used.has(index)) index += 1
  return index
}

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
  const claimed = new Set<string>()
  const byId = sessions.list.getSnapshot().byId
  for (const id of openIds) {
    const summary = byId[id] as SessionSummary | undefined
    const title = summary?.title ?? summary?.displayTitle ?? assigned.get(id)
    if (title !== undefined) claimed.add(title)
    if (hasContent(id)) continue
    const index = defaultSideChatIndex(title)
    if (index !== undefined) used.add(index)
  }
  let index = 1
  while (used.has(index)) index += 1
  // A content side chat can still carry a default-looking title (for example
  // before its generated title lands); it does not take a sequence number, but
  // it must not make two tabs share the same title.
  while (claimed.has(sideChatTitleForIndex(index))) index += 1
  return index
}

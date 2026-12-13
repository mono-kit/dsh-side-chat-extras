/** Ordinal ledger and next free number for default side chat titles. */
import { defaultSideChatIndex } from '../../title.ts'

/**
 * Reconcile one source's open side chat ordinals against the tracked map.
 *
 * Stored ordinals survive auto-renames while their tab stays open. Closed
 * tabs drop out of `openIds` and release their number. An open tab without a
 * stored ordinal is seeded from its default-looking title, then given the
 * smallest remaining number so content tabs still occupy a sequence slot.
 * @param openIds - child Session ids of currently open side chat tabs.
 * @param stored - last known ordinal per child Session id.
 * @param titleOf - current display title reader for one child Session.
 * @returns unique ordinals for the open tabs.
 */
export function reconcileSideChatOrdinals(
  openIds: readonly string[],
  stored: ReadonlyMap<string, number>,
  titleOf: (id: string) => string | undefined,
): Map<string, number> {
  const ordinals = new Map<string, number>()
  const used = new Set<number>()
  for (const id of openIds) {
    const value = stored.get(id)
    if (value === undefined || !Number.isInteger(value) || value < 1 || used.has(value)) continue
    ordinals.set(id, value)
    used.add(value)
  }
  for (const id of openIds) {
    if (ordinals.has(id)) continue
    const value = defaultSideChatIndex(titleOf(id))
    if (value === undefined || used.has(value)) continue
    ordinals.set(id, value)
    used.add(value)
  }
  for (const id of openIds) {
    if (ordinals.has(id)) continue
    let value = 1
    while (used.has(value)) value += 1
    ordinals.set(id, value)
    used.add(value)
  }
  return ordinals
}

/**
 * Find the smallest free one-based ordinal.
 * @param ordinals - ordinals currently occupied by open tabs.
 * @returns the first unoccupied number.
 */
export function nextSideChatOrdinal(ordinals: ReadonlyMap<string, number>): number {
  const used = new Set(ordinals.values())
  let index = 1
  while (used.has(index)) index += 1
  return index
}

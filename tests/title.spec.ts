/** Default side chat title derivation from open tabs. */
import { describe, expect, it } from 'vitest'
import { nextSideChatOrdinal, reconcileSideChatOrdinals } from '../src/client/sidechat/title.ts'
import { defaultSideChatIndex, sideChatTitleForIndex } from '../src/title.ts'
import type { SessionsService } from '../src/types.ts'

/** Build a fake Session list from summary rows. */
function sessionsWith(rows: Readonly<Record<string, unknown>>): SessionsService {
  return { list: { getSnapshot: () => ({ byId: rows }) } } as unknown as SessionsService
}

describe('defaultSideChatIndex', () => {
  it('reads one-based defaults and ignores other titles', () => {
    expect(defaultSideChatIndex('Side chat')).toBe(1)
    expect(defaultSideChatIndex('Side chat 2')).toBe(2)
    expect(defaultSideChatIndex('Side chat 12')).toBe(12)
    expect(defaultSideChatIndex('Root (1)')).toBeUndefined()
    expect(defaultSideChatIndex(undefined)).toBeUndefined()
  })

  it('builds the default title for one index', () => {
    expect(sideChatTitleForIndex(1)).toBe('Side chat')
    expect(sideChatTitleForIndex(2)).toBe('Side chat 2')
  })
})

describe('reconcileSideChatOrdinals', () => {
  it('keeps stored ordinals and fills the lowest free number', () => {
    const ordinals = reconcileSideChatOrdinals(['a', 'b'], new Map([['a', 1], ['b', 3]]), () => undefined)
    expect([...ordinals]).toEqual([['a', 1], ['b', 3]])
    expect(nextSideChatOrdinal(ordinals)).toBe(2)
  })

  it('releases the ordinal of a closed tab', () => {
    const ordinals = reconcileSideChatOrdinals(['a'], new Map([['a', 1], ['b', 2]]), () => undefined)
    expect(nextSideChatOrdinal(ordinals)).toBe(2)
  })

  it('seeds an open tab from its default-looking title', () => {
    const ordinals = reconcileSideChatOrdinals(['a'], new Map(), () => 'Side chat 3')
    expect(ordinals.get('a')).toBe(3)
    expect(nextSideChatOrdinal(ordinals)).toBe(1)
  })

  it('gives a content tab without an ordinal a sequence slot', () => {
    const ordinals = reconcileSideChatOrdinals(['a'], new Map(), () => 'Generated title')
    expect(ordinals.get('a')).toBe(1)
    expect(nextSideChatOrdinal(ordinals)).toBe(2)
  })

  it('keeps duplicate stored ordinals unique', () => {
    const ordinals = reconcileSideChatOrdinals(['a', 'b'], new Map([['a', 2], ['b', 2]]), () => undefined)
    expect(new Set(ordinals.values()).size).toBe(2)
    expect(nextSideChatOrdinal(ordinals)).toBe(3)
  })
})

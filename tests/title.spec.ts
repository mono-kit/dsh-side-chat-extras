/** Default side chat title derivation from open tabs. */
import { describe, expect, it } from 'vitest'
import { nextOpenSideChatIndex } from '../src/client/title.ts'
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

describe('nextOpenSideChatIndex', () => {
  it('uses the smallest free index among open default-titled tabs', () => {
    const sessions = sessionsWith({
      a: { title: 'Side chat' },
      b: { title: 'Side chat 3' },
      c: { title: 'Side chat 2' },
    })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b', 'c'])).toBe(4)
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'])).toBe(2)
  })

  it('ignores closed tabs and non-default titles', () => {
    const sessions = sessionsWith({
      open: { title: 'Side chat' },
      closed: { title: 'Side chat 2' },
      auto: { title: 'Generated title' },
    })
    expect(nextOpenSideChatIndex(sessions, ['open', 'auto'])).toBe(2)
    expect(nextOpenSideChatIndex(sessions, [])).toBe(1)
  })

  it('does not let content side chats consume a sequence number', () => {
    const sessions = sessionsWith({ a: { title: 'Generated title' }, b: { title: 'Side chat' } })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'], new Map(), id => id === 'a')).toBe(2)
  })

  it('avoids reusing a default-looking title that another open tab still shows', () => {
    const sessions = sessionsWith({ a: { title: 'Side chat' }, b: { title: 'Side chat 2' } })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'], new Map(), id => id === 'a')).toBe(3)
  })

  it('counts client-assigned titles before the Session list catches up', () => {
    const assigned = new Map([['child', 'Side chat 2']])
    expect(nextOpenSideChatIndex(sessionsWith({}), ['child'], assigned)).toBe(1)
    expect(nextOpenSideChatIndex(sessionsWith({ child1: { title: 'Side chat' } }), ['child1', 'child'], assigned)).toBe(3)
  })
})

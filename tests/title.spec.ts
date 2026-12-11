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
  it('counts every open side chat in creation order', () => {
    const sessions = sessionsWith({ a: { title: 'Side chat' }, b: { title: 'Side chat 2' } })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'])).toBe(3)
    expect(nextOpenSideChatIndex(sessions, [])).toBe(1)
  })

  it('counts a content side chat whose title is already generated', () => {
    const sessions = sessionsWith({ a: { title: 'Generated title' }, b: { title: 'Side chat 2' } })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'])).toBe(3)
  })

  it('does not count closed tabs', () => {
    const sessions = sessionsWith({ open: { title: 'Side chat' }, closed: { title: 'Side chat 2' } })
    expect(nextOpenSideChatIndex(sessions, ['open'])).toBe(2)
  })

  it('skips default titles still shown by an open tab', () => {
    const sessions = sessionsWith({ a: { title: 'Side chat' }, b: { title: 'Side chat 3' } })
    expect(nextOpenSideChatIndex(sessions, ['a', 'b'])).toBe(4)
  })

  it('counts client-assigned titles before the Session list catches up', () => {
    const assigned = new Map([['child', 'Side chat 2']])
    const sessions = sessionsWith({ child1: { title: 'Side chat' } })
    expect(nextOpenSideChatIndex(sessions, ['child1', 'child'], assigned)).toBe(3)
  })
})

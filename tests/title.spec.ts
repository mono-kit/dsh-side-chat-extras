/** Default side chat title derivation. */
import { describe, expect, it } from 'vitest'
import { nextSideChatTitle } from '../src/client/title.ts'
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

describe('nextSideChatTitle', () => {
  it('continuously counts default-titled side children of one source', () => {
    const sessions = sessionsWith({
      a: { parentId: 'source', origin: 'side', title: 'Side chat' },
      b: { parentId: 'source', origin: 'side', title: 'Side chat 2' },
      c: { parentId: 'source', origin: 'side', title: 'Root (1)' },
      d: { parentId: 'other', origin: 'side', title: 'Side chat 9' },
    })
    expect(nextSideChatTitle(sessions, 'source')).toBe('Side chat 3')
  })

  it('starts at Side chat without prior default-titled children', () => {
    expect(nextSideChatTitle(sessionsWith({}), 'source')).toBe('Side chat')
  })
})

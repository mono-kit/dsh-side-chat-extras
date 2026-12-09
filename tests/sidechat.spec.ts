/** The creation helper forks through the official Remote and opens the official tab address. */
import { describe, expect, it, vi } from 'vitest'
import { openNewSideChat } from '../src/client/sidechat.ts'
import { OFFICIAL_ADDRESS_PREFIX, OFFICIAL_TAB_KIND, sidechatAddress } from '../src/types.ts'

describe('sidechatAddress', () => {
  it('encodes the child Session identity into the official resource address', () => {
    expect(sidechatAddress('session-a/b c')).toBe(`${OFFICIAL_ADDRESS_PREFIX}session-a%2Fb%20c`)
  })
})

describe('openNewSideChat', () => {
  it('forks from the source Session, then reveals the official side chat tab', async () => {
    const fork = vi.fn(async (_request: { sessionId: string }) => ({ sessionId: 'session-child' }))
    const openResource = vi.fn()
    const host = { remote: { sidechat: { fork } }, sidebarRight: { openResource } }

    await expect(openNewSideChat(host, 'session-source')).resolves.toBe('session-child')
    expect(fork).toHaveBeenCalledExactlyOnceWith({ sessionId: 'session-source' })
    expect(openResource).toHaveBeenCalledExactlyOnceWith(
      sidechatAddress('session-child'),
      { kind: OFFICIAL_TAB_KIND },
    )
  })

  it('refuses when the official plugin is not active', async () => {
    const host = { remote: {}, sidebarRight: { openResource: vi.fn() } }
    await expect(openNewSideChat(host, 'session-source')).rejects.toThrow(/official side conversation plugin/u)
  })
})

/** The creation helper forks through the official Remote, waits for the child listing, and opens the official tab. */
import { describe, expect, it, vi } from 'vitest'
import { openNewSideChat } from '../src/client/sidechat.ts'
import {
  OFFICIAL_ADDRESS_PREFIX, OFFICIAL_TAB_KIND, sidechatAddress,
  type RemoteResult, type SessionsService, type SidechatForkValue,
} from '../src/types.ts'

/** Build one successful fork envelope with the official branded Session identity. */
function success(id: string): RemoteResult<SidechatForkValue> {
  return { ok: true, value: { sessionId: id as SidechatForkValue['sessionId'] } }
}

/** Build one refused fork envelope; only the code is read by the bundle. */
function failure(code: string): RemoteResult<SidechatForkValue> {
  return { ok: false, error: { code } as never }
}

/** Build a fake Session list whose listing the test controls. */
function fakeSessions(initialIds: readonly string[] = []): {
  readonly service: SessionsService
  readonly add: (id: string) => void
} {
  const state = { byId: Object.fromEntries(initialIds.map(id => [id, {}])) as Record<string, unknown> }
  const listeners = new Set<() => void>()
  return {
    service: {
      list: {
        getSnapshot: () => state,
        subscribe: (listener: () => void) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
      },
    } as unknown as SessionsService,
    add: (id) => {
      state.byId[id] = {}
      for (const listener of [...listeners]) listener()
    },
  }
}

describe('sidechatAddress', () => {
  it('encodes the child Session identity into the official resource address', () => {
    expect(sidechatAddress('session-a/b c')).toBe(`${OFFICIAL_ADDRESS_PREFIX}session-a%2Fb%20c`)
  })
})

describe('openNewSideChat', () => {
  it('forks from the source, then reveals the tab in that sidebar', async () => {
    const sessions = fakeSessions(['session-child'])
    const fork = vi.fn(async (): Promise<RemoteResult<SidechatForkValue>> => success('session-child'))
    const openResourceIn = vi.fn()
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn } }

    await expect(openNewSideChat(host, 'session-source')).resolves.toBe('session-child')
    expect(fork).toHaveBeenCalledExactlyOnceWith({ sessionId: 'session-source' })
    expect(openResourceIn).toHaveBeenCalledExactlyOnceWith(
      'session-source',
      sidechatAddress('session-child'),
      { kind: OFFICIAL_TAB_KIND },
    )
  })

  it('does not reveal the tab before the child reaches the Session list', async () => {
    const sessions = fakeSessions()
    const fork = vi.fn(async (): Promise<RemoteResult<SidechatForkValue>> => success('session-child'))
    const openResourceIn = vi.fn()
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn } }

    const opening = openNewSideChat(host, 'session-source')
    await vi.waitFor(() => { expect(fork).toHaveBeenCalledTimes(1) })
    expect(openResourceIn).not.toHaveBeenCalled()
    sessions.add('session-child')
    await expect(opening).resolves.toBe('session-child')
    expect(openResourceIn).toHaveBeenCalledOnce()
  })

  it('reports a refused fork without opening a tab', async () => {
    const sessions = fakeSessions()
    const fork = vi.fn(async (): Promise<RemoteResult<SidechatForkValue>> => failure('session/fork-unavailable'))
    const openResourceIn = vi.fn()
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn } }

    await expect(openNewSideChat(host, 'session-source')).rejects.toThrow(/fork was refused \(session\/fork-unavailable\)/u)
    expect(openResourceIn).not.toHaveBeenCalled()
  })

  it('refuses when the official plugin is not active', async () => {
    const sessions = fakeSessions()
    const host = { remote: {}, sessions: sessions.service, sidebarRight: { openResourceIn: vi.fn() } }
    await expect(openNewSideChat(host, 'session-source')).rejects.toThrow(/official side conversation plugin/u)
  })
})

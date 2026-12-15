/** The creation helper forks through the official Remote, waits for the child listing, and opens the official tab. */
import { describe, expect, it, vi } from 'vitest'
import { openNewSideChat, type NewSideChatHost } from '../src/client/sidechat/create.ts'
import { sideChatSettings } from '../src/client/settings/store.ts'
import { SETTINGS_NAMESPACE } from '../src/settings-shared.ts'
import {
  OFFICIAL_ADDRESS_PREFIX, OFFICIAL_TAB_KIND, sidechatAddress, sidechatSessionOf,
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

describe('sidechatSessionOf', () => {
  it('reads the child Session identity back from an official side-chat address', () => {
    expect(sidechatSessionOf(sidechatAddress('session-a/b c'))).toBe('session-a/b c')
  })

  it('rejects foreign, empty, raw-path and malformed addresses', () => {
    expect(sidechatSessionOf('dsh-resource://sidechat/other/session-a')).toBeUndefined()
    expect(sidechatSessionOf(OFFICIAL_ADDRESS_PREFIX)).toBeUndefined()
    expect(sidechatSessionOf(`${OFFICIAL_ADDRESS_PREFIX}session/raw`)).toBeUndefined()
    expect(sidechatSessionOf(`${OFFICIAL_ADDRESS_PREFIX}%E0%A4%A`)).toBeUndefined()
  })
})


/** A Session list whose rows the test can mutate, as the real service does. */
function mutableSessions(initial: Record<string, unknown> = {}): {
  readonly service: SessionsService
  readonly rows: Record<string, unknown>
} {
  const rows = { ...initial }
  return {
    service: {
      list: {
        getSnapshot: () => ({ byId: rows }),
        subscribe: () => () => {},
      },
    } as unknown as SessionsService,
    rows,
  }
}

/** A host whose session Remote records renames and updates the fake list. */
function renamingHost(): {
  readonly host: NewSideChatHost
  readonly titles: string[]
  readonly openResourceIn: ReturnType<typeof vi.fn>
  readonly tabs: { kind: string; contentId: string }[]
} {
  const { service, rows } = mutableSessions()
  const titles: string[] = []
  let child = 0
  const fork = vi.fn(async () => { const sessionId = `child-${++child}`; rows[sessionId] = {}; return { ok: true as const, value: { sessionId } } })
  const rename = vi.fn(async ({ sessionId, title }: { sessionId: string; title: string }) => {
    titles.push(title)
    rows[sessionId] = { parentId: 'source', origin: 'side', title }
    return { ok: true as const, value: { title, sessionId } }
  })
  const tabs: { kind: string; contentId: string }[] = []
  const openResourceIn = vi.fn((_sessionId: string, address: string) => { tabs.push({ kind: 'sidechat', contentId: address }) })
  return {
    host: {
      remote: { sidechat: { fork }, session: { rename } },
      sessions: service,
      sidebarRight: { openResourceIn, tabsIn: () => tabs },
    } as unknown as NewSideChatHost,
    titles,
    openResourceIn,
    tabs,
  }
}


describe('openNewSideChat', () => {
  it('forks from the source, then reveals the tab in that sidebar', async () => {
    const sessions = fakeSessions(['session-child'])
    const fork = vi.fn(async (): Promise<RemoteResult<SidechatForkValue>> => success('session-child'))
    const openResourceIn = vi.fn()
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn, tabsIn: () => [] } }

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
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn, tabsIn: () => [] } }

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
    const host = { remote: { sidechat: { fork } }, sessions: sessions.service, sidebarRight: { openResourceIn, tabsIn: () => [] } }

    await expect(openNewSideChat(host, 'session-source')).rejects.toThrow(/fork was refused \(session\/fork-unavailable\)/u)
    expect(openResourceIn).not.toHaveBeenCalled()
  })

  it('numbers consecutive side chats under one source', async () => {
    const { host, titles } = renamingHost()
    await openNewSideChat(host, 'source')
    await openNewSideChat(host, 'source')
    expect(titles).toEqual(['Side chat', 'Side chat 2'])
  })

  it('keeps default numbering monotonic when the Session list lags behind the renames', async () => {
    const rows: Record<string, unknown> = {}
    const titles: string[] = []
    let child = 0
    const fork = vi.fn(async () => {
      const sessionId = `lag-${++child}`
      rows[sessionId] = {}
      return { ok: true as const, value: { sessionId } }
    })
    const rename = vi.fn(async ({ title }: { title: string }) => {
      titles.push(title)
      return { ok: true as const, value: { title, sessionId: 'lag' } }
    })
    const tabs: { kind: string; contentId: string }[] = []
    const host = {
      remote: { sidechat: { fork }, session: { rename } },
      sessions: { list: { getSnapshot: () => ({ byId: rows }), subscribe: () => () => {} } } as unknown as SessionsService,
      sidebarRight: {
        openResourceIn: vi.fn((_sessionId: string, address: string) => { tabs.push({ kind: 'sidechat', contentId: address }) }),
        tabsIn: () => tabs,
      },
    } as unknown as NewSideChatHost
    await openNewSideChat(host, 'lag-source')
    await openNewSideChat(host, 'lag-source')
    expect(titles).toEqual(['Side chat', 'Side chat 2'])
  })

  it('fills the lowest ordinal gap after closing a middle tab', async () => {
    const { host, titles, tabs } = renamingHost()
    await openNewSideChat(host, 'source')
    await openNewSideChat(host, 'source')
    await openNewSideChat(host, 'source')
    await openNewSideChat(host, 'source')
    tabs.splice(1, 1)
    await openNewSideChat(host, 'source')
    expect(titles).toEqual(['Side chat', 'Side chat 2', 'Side chat 3', 'Side chat 4', 'Side chat 2'])
  })

  it('reuses the number of a closed side chat tab', async () => {
    const { host, titles, tabs } = renamingHost()
    await openNewSideChat(host, 'source')
    await openNewSideChat(host, 'source')
    tabs.pop()
    await openNewSideChat(host, 'source')
    expect(titles).toEqual(['Side chat', 'Side chat 2', 'Side chat 2'])
  })

  it('counts an open side chat that already has content', async () => {
    const rows: Record<string, unknown> = { 'child-a': { title: 'Generated title' } }
    const tabs = [{ kind: 'sidechat', contentId: sidechatAddress('child-a') }]
    const titles: string[] = []
    const fork = vi.fn(async () => { rows['child-b'] = {}; return { ok: true as const, value: { sessionId: 'child-b' as never } } })
    const rename = vi.fn(async ({ sessionId, title }: { sessionId: string; title: string }) => {
      titles.push(title)
      rows[sessionId] = { title }
      return { ok: true as const, value: { title, sessionId } }
    })
    const sessions = { list: { getSnapshot: () => ({ byId: rows }), subscribe: () => () => {} } } as unknown as SessionsService
    const host = {
      remote: { sidechat: { fork }, session: { rename } },
      sessions,
      sidebarRight: {
        openResourceIn: vi.fn((_sessionId: string, address: string) => { tabs.push({ kind: 'sidechat', contentId: address }) }),
        tabsIn: () => tabs,
      },
    } as unknown as NewSideChatHost
    await openNewSideChat(host, 'source')
    expect(titles).toEqual(['Side chat 2'])
  })

  it('persists assigned ordinals through the Host settings Remote', async () => {
    const namespaceValue: Record<string, unknown> = {
      askInSideChat: true, reuseActiveSideChat: true, ordinals: {},
    }
    let revision = 1
    const mutate = vi.fn(async (_ns: string, ops: readonly { op: 'set'; path: readonly string[]; value: unknown }[]) => {
      for (const op of ops) {
        const [head, child] = op.path
        if (head === undefined) continue
        if (child === undefined) namespaceValue[head] = op.value
        else namespaceValue[head] = { ...(namespaceValue[head] as object), [child]: op.value }
      }
      revision += 1
      return { ok: true as const, value: { ns: SETTINGS_NAMESPACE, value: namespaceValue, revision } }
    })
    sideChatSettings.attach({
      describe: async () => ({
        ok: true as const,
        value: { namespaces: [{ ns: SETTINGS_NAMESPACE, value: namespaceValue, revision }] },
      }),
      mutate,
    })
    await sideChatSettings.load()
    const sessions = fakeSessions(['session-child'])
    const host = {
      remote: { sidechat: { fork: vi.fn(async (): Promise<RemoteResult<SidechatForkValue>> => success('session-child')) } },
      sessions: sessions.service,
      sidebarRight: { openResourceIn: vi.fn(), tabsIn: () => [] },
    } as unknown as NewSideChatHost
    await openNewSideChat(host, 'persist-source')
    await vi.waitFor(() => { expect(mutate).toHaveBeenCalled() })
    expect(sideChatSettings.ordinalsFor('persist-source')).toEqual({ 'session-child': 1 })
    expect(namespaceValue.ordinals).toMatchObject({ 'persist-source': { 'session-child': 1 } })
  })

  it('does not block opening when the default title rename fails', async () => {
    const host = {
      remote: { sidechat: { fork: vi.fn(async () => ({ ok: true as const, value: { sessionId: 'child-1' as never } })) }, session: { rename: vi.fn(async () => ({ ok: false as const, error: { code: 'gateway/internal' } })) } },
      sessions: mutableSessions({ 'child-1': {} }).service,
      sidebarRight: { openResourceIn: vi.fn(), tabsIn: () => [] },
      logger: { warn: vi.fn() },
    } as unknown as NewSideChatHost
    await expect(openNewSideChat(host, 'source')).resolves.toBe('child-1')
    expect(host.sidebarRight.openResourceIn).toHaveBeenCalledOnce()
    expect(host.logger?.warn).toHaveBeenCalledOnce()
  })

  it('refuses when the official plugin is not active', async () => {
    const sessions = fakeSessions()
    const host = { remote: {}, sessions: sessions.service, sidebarRight: { openResourceIn: vi.fn(), tabsIn: () => [] } }
    await expect(openNewSideChat(host, 'session-source')).rejects.toThrow(/official side conversation plugin/u)
  })
})

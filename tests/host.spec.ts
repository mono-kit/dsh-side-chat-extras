/** Host half: refresh default-titled side chats after their first user message. */
import { describe, expect, it, vi } from 'vitest'
import { apply, Config } from '../src/index.ts'

type HostContext = Parameters<typeof apply>[0]

/** Build a fake Host context and return its registered session listener. */
function fakeHost(
  title: { title: string; source: { kind: string } } | undefined,
  settings?: { configure(options: { auto: boolean }): unknown },
): {
  readonly ctx: HostContext
  readonly refresh: ReturnType<typeof vi.fn>
  readonly warn: ReturnType<typeof vi.fn>
  readonly emit: (session: { id: string; header: { origin?: string } }, type: string) => void
  readonly setTitle: (next: { title: string; source: { kind: string } } | undefined) => void
} {
  const refresh = vi.fn(async () => undefined)
  const warn = vi.fn()
  const listeners: ((session: { id: string; header: { origin?: string } }, event: { type: string }) => void)[] = []
  let current = title
  const ctx = {
    sessionTitle: { get: () => current, refresh },
    get: (name: string) => name === 'settings' ? settings : undefined,
    logger: { warn },
    on: (_event: string, listener: (session: { id: string; header: { origin?: string } }, event: { type: string }) => void) => {
      listeners.push(listener)
      return () => {}
    },
    effect: (callback: () => (() => void) | void) => { callback() },
  } as unknown as HostContext
  return {
    ctx,
    refresh,
    warn,
    emit: (session, type) => { for (const listener of listeners) listener(session, { type }) },
    setTitle: (next) => { current = next },
  }
}

describe('side chat Host config', () => {
  it('defaults both settings live and starts with an empty ordinal ledger', () => {
    const config = Config({})
    expect(config.askInSideChat.get()).toBe(true)
    expect(config.reuseActiveSideChat.get()).toBe(true)
    expect(config.ordinals.get()).toEqual({})
  })

  it('opts out of the generic settings form when the settings service is present', () => {
    const configure = vi.fn((_options: { auto: boolean }) => undefined)
    const host = fakeHost(undefined, { configure })
    apply(host.ctx)
    expect(configure).toHaveBeenCalledExactlyOnceWith({ auto: false })
  })
})

describe('side chat auto title host half', () => {
  it('refreshes a default-titled side chat once after its first user message', async () => {
    const host = fakeHost({ title: 'Side chat 2', source: { kind: 'user' } })
    apply(host.ctx)
    const session = { id: 'child', header: { origin: 'side' } }
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledExactlyOnceWith(session)
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('ignores main conversations, non-default titles and non-user sources', () => {
    const host = fakeHost({ title: 'Side chat', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit({ id: 'main', header: {} }, 'user/message')
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit({ id: 'child', header: { origin: 'side' } }, 'assistant/message')
    expect(host.refresh).not.toHaveBeenCalled()

    const providerTitle = fakeHost({ title: 'Side chat', source: { kind: 'provider' } })
    apply(providerTitle.ctx)
    providerTitle.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    expect(providerTitle.refresh).not.toHaveBeenCalled()

    const renamed = fakeHost({ title: 'My chat', source: { kind: 'user' } })
    apply(renamed.ctx)
    renamed.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    expect(renamed.refresh).not.toHaveBeenCalled()
  })

  it('refreshes when the client rename lands after the first user message', () => {
    const host = fakeHost(undefined)
    apply(host.ctx)
    const session = { id: 'child', header: { origin: 'side' } }
    host.emit(session, 'user/message')
    expect(host.refresh).not.toHaveBeenCalled()
    host.setTitle({ title: 'Side chat 2', source: { kind: 'user' } })
    host.emit(session, 'session/title')
    expect(host.refresh).toHaveBeenCalledExactlyOnceWith(session)
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('waits for the first user message when the default title already exists', () => {
    const host = fakeHost({ title: 'Side chat', source: { kind: 'user' } })
    apply(host.ctx)
    const session = { id: 'child', header: { origin: 'side' } }
    host.emit(session, 'session/title')
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('logs a failed refresh without throwing', async () => {
    const host = fakeHost({ title: 'Side chat', source: { kind: 'user' } })
    host.refresh.mockRejectedValueOnce(new Error('provider unavailable'))
    apply(host.ctx)
    host.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    await vi.waitFor(() => { expect(host.warn).toHaveBeenCalledOnce() })
    expect(host.warn.mock.calls[0]?.[0]).toContain('automatic title refresh failed')
  })
})

/** Host half: refresh default-titled side chats after their first user message. */
import { describe, expect, it, vi } from 'vitest'
import { apply } from '../src/index.ts'
import { createSideChatTitleRefresher } from '../src/title-refresh.ts'

type HostContext = Parameters<typeof apply>[0]

/** Build a fake Host context and return its registered session listener. */
function fakeHost(title: { title: string; source: { kind: string } } | undefined): {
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

describe('side chat auto title host half', () => {
  it('refreshes a default-titled side chat once after its first user message', async () => {
    const host = fakeHost({ title: '侧边对话 (1)', source: { kind: 'user' } })
    apply(host.ctx)
    const session = { id: 'child', header: { origin: 'side' } }
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledExactlyOnceWith(session)
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('ignores main conversations, non-default titles and non-user sources', () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit({ id: 'main', header: {} }, 'user/message')
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit({ id: 'child', header: { origin: 'side' } }, 'assistant/message')
    expect(host.refresh).not.toHaveBeenCalled()

    const providerTitle = fakeHost({ title: 'Side conversation', source: { kind: 'provider' } })
    apply(providerTitle.ctx)
    providerTitle.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    expect(providerTitle.refresh).not.toHaveBeenCalled()

    const renamed = fakeHost({ title: 'My chat', source: { kind: 'user' } })
    apply(renamed.ctx)
    renamed.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    expect(renamed.refresh).not.toHaveBeenCalled()
  })

  it('waits for the first user message when the default title already exists', () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(host.ctx)
    const session = { id: 'child', header: { origin: 'side' } }
    host.emit(session, 'session/title')
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit(session, 'user/message')
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('logs a failed refresh without throwing', async () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    host.refresh.mockRejectedValueOnce(new Error('provider unavailable'))
    apply(host.ctx)
    host.emit({ id: 'child', header: { origin: 'side' } }, 'user/message')
    await vi.waitFor(() => { expect(host.warn).toHaveBeenCalledOnce() })
    expect(host.warn.mock.calls[0]?.[0]).toContain('automatic title refresh failed')
  })
})


describe('side chat title input boundary', () => {
  it('passes only messages after the fork boundary to the registered provider', async () => {
    const seen: { seq: number; text: string }[][] = []
    const original = vi.fn(async (request: { messages: { seq: number; text: string }[] }) => {
      seen.push(request.messages)
      return { title: 'Side input title', messageSeqs: [request.messages[0]!.seq] }
    })
    const provider = { id: 'first-prompt', automatic: 'first-prompt', generate: original }
    const session = { id: 'child', header: { origin: 'side' }, inheritedEventCount: 4 }
    const refresh = vi.fn(async (target: unknown) => {
      const result = await provider.generate({
        session: target,
        messages: [
          { seq: 1, text: 'main conversation input' },
          { seq: 4, text: 'side conversation input' },
          { seq: 5, text: 'later side input' },
        ],
      } as never)
      return { title: result.title, source: { kind: 'provider' } }
    })
    const ctx = {
      sessionTitle: { registration: { provider }, refresh, rename: vi.fn() },
    } as never
    const refresher = createSideChatTitleRefresher(ctx)
    await refresher.refresh(session as never)
    expect(seen).toEqual([[
      { seq: 4, text: 'side conversation input' },
      { seq: 5, text: 'later side input' },
    ]])
    expect(refresh).toHaveBeenCalledWith(session)
    expect(ctx).toBeDefined()
    refresher.dispose()
    expect(provider.generate).toBe(original)
  })

  it('pins an all-prompts title after the filtered refresh so later messages cannot re-title from inherited history', async () => {
    const provider = {
      id: 'all-prompts',
      automatic: 'all-prompts',
      generate: vi.fn(async () => ({ title: 'Side input title', messageSeqs: [4] })),
    }
    const rename = vi.fn()
    const ctx = {
      sessionTitle: {
        registration: { provider },
        refresh: async () => ({ title: 'Side input title', source: { kind: 'provider' } }),
        rename,
      },
    } as never
    const refresher = createSideChatTitleRefresher(ctx)
    await refresher.refresh({ inheritedEventCount: 4 } as never)
    expect(rename).toHaveBeenCalledWith({ inheritedEventCount: 4 }, 'Side input title')
    refresher.dispose()
  })
})

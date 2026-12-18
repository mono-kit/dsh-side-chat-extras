/** Host behavior: title a default-titled sidechat once, on its first human input. */
import { describe, expect, it, vi } from 'vitest'
import { apply } from '../src/index.ts'

type HostContext = Parameters<typeof apply>[0]
type SourceKind = 'user' | 'provider' | 'model'
interface FakeTitle { title: string; source: { kind: SourceKind } }
interface FakeSession { id: string; header: { origin?: string } }
interface FakeMessage {
  type: string
  data?: {
    source?: { kind: string }
    content?: readonly { type: string; text?: string }[]
  }
}

const HUMAN_TEXT = {
  type: 'user/message',
  data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Name this side conversation' }] },
} as const

/** Register the Host listener with a small title-service stand-in. */
function fakeHost(title: FakeTitle | undefined) {
  const refresh = vi.fn(async () => undefined)
  const warn = vi.fn()
  const listeners: ((session: FakeSession, event: FakeMessage) => void)[] = []
  let current = title
  const ctx = {
    sessionTitle: { get: () => current, refresh },
    logger: { warn },
    on: (_event: string, listener: (session: FakeSession, event: FakeMessage) => void) => {
      listeners.push(listener)
      return () => {}
    },
    effect: (callback: () => (() => void) | void) => { callback() },
  } as unknown as HostContext
  return {
    ctx,
    refresh,
    warn,
    emit: (session: FakeSession, event: FakeMessage) => {
      for (const listener of listeners) listener(session, event)
    },
  }
}

const SIDECHAT: FakeSession = { id: 'child', header: { origin: 'side' } }

describe('sidechat title trigger', () => {
  it('asks for one refresh on the first text message from a human in a default-titled sidechat', () => {
    const host = fakeHost({ title: '侧边对话 (1)', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledExactlyOnceWith(SIDECHAT)
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('keeps waiting for the first message that has title-eligible text', () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit(SIDECHAT, { type: 'user/message', data: { source: { kind: 'user' }, content: [] } })
    host.emit(SIDECHAT, { type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: '  ' }] } })
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('ignores non-human user-role messages and all other events', () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit(SIDECHAT, { type: 'assistant/message' })
    host.emit(SIDECHAT, {
      type: 'user/message', data: { source: { kind: 'system' }, content: [{ type: 'text', text: 'injected' }] },
    })
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('only touches default user-titled sidechat sessions', () => {
    const main = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(main.ctx)
    main.emit({ id: 'main', header: {} }, HUMAN_TEXT)
    expect(main.refresh).not.toHaveBeenCalled()

    const providerTitle = fakeHost({ title: 'Side conversation', source: { kind: 'provider' } })
    apply(providerTitle.ctx)
    providerTitle.emit(SIDECHAT, HUMAN_TEXT)
    expect(providerTitle.refresh).not.toHaveBeenCalled()

    const renamed = fakeHost({ title: 'My chat', source: { kind: 'user' } })
    apply(renamed.ctx)
    renamed.emit(SIDECHAT, HUMAN_TEXT)
    expect(renamed.refresh).not.toHaveBeenCalled()
  })

  it('waits for a user message when the default title already exists', () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    apply(host.ctx)
    host.emit(SIDECHAT, { type: 'session/title' })
    expect(host.refresh).not.toHaveBeenCalled()
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledOnce()
  })

  it('logs a failed refresh and does not retry the one-shot action', async () => {
    const host = fakeHost({ title: 'Side conversation', source: { kind: 'user' } })
    host.refresh.mockRejectedValueOnce(new Error('provider unavailable'))
    apply(host.ctx)
    host.emit(SIDECHAT, HUMAN_TEXT)
    await vi.waitFor(() => { expect(host.warn).toHaveBeenCalledOnce() })
    expect(host.warn.mock.calls[0]?.[0]).toContain('automatic title refresh failed')
    host.emit(SIDECHAT, HUMAN_TEXT)
    expect(host.refresh).toHaveBeenCalledOnce()
  })
})

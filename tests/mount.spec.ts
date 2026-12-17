/** Mounting registers the guide card and the Command+; fixed shortcut. */
import { describe, expect, it, vi } from 'vitest'
import { mountSideChatEnhancements } from '../src/client/mount.ts'
import { SETTINGS_NAMESPACE } from '../src/settings-shared.ts'
import { PLUGIN_ID, PLUGIN_KIND } from '../src/types.ts'

type FixedInput = {
  readonly type: 'keydown'
  readonly gesture: {
    readonly code: string
    readonly meta: boolean
    readonly control: boolean
    readonly alt: boolean
    readonly shift: boolean
    readonly repeat: boolean
    readonly composing: boolean
    readonly defaultPrevented: boolean
  }
  readonly context: { readonly modal: string | null; readonly region: 'page' | 'editable' | 'terminal' }
  consume(): void
}

/** Collect the registrations one mount performs against a fake Client context. */
function fakeClient(platform: 'macos' | 'windows' = 'macos'): {
  readonly ctx: Parameters<typeof mountSideChatEnhancements>[0]
  readonly tabDefinitions: Readonly<Record<string, unknown>>[]
  readonly slotOptions: Readonly<Record<string, unknown>>[]
  readonly fork: ReturnType<typeof vi.fn>
  readonly rename: ReturnType<typeof vi.fn>
  readonly openResourceIn: ReturnType<typeof vi.fn>
  readonly fixedCommands: Readonly<Record<string, unknown>>[]
  readonly rows: Record<string, unknown>
  readonly interactions: Readonly<Record<string, unknown>>[]
  readonly insertQuote: ReturnType<typeof vi.fn>
  readonly setActive: (tab: { kind: string; contentId: string } | undefined) => void
  readonly emitKey: (overrides?: Partial<FixedInput['gesture']> & { modal?: string | null; region?: FixedInput['context']['region'] }) => ReturnType<typeof vi.fn>
} {
  const tabDefinitions: Record<string, unknown>[] = []
  const slotOptions: Record<string, unknown>[] = []
  const fixedCommands: Record<string, unknown>[] = []
  const keyListeners: ((input: FixedInput) => void)[] = []
  const effects: (() => void)[] = []
  const rows: Record<string, unknown> = { 'session-child': {}, 'session-source': { blank: false } }
  const interactions: Record<string, unknown>[] = []
  const insertQuote = vi.fn(() => true)
  let activeTab: { kind: string; contentId: string } | undefined
  const fork = vi.fn(async (_request: { sessionId: string }) => ({ ok: true as const, value: { sessionId: 'session-child' as never } }))
  const rename = vi.fn(async () => ({ ok: true as const, value: { title: 'Side chat' } }))
  const openResourceIn = vi.fn()
  const ctx = {
    remote: { sidechat: { fork }, session: { rename } },
    get: (name: string) => name === 'remote.sidechat' ? { fork } : name === 'remote.session' ? { rename } : undefined,
    sessions: {
      list: {
        getSnapshot: () => ({ byId: rows }),
        subscribe: () => () => {},
      },
      binding: (id: string) => id === 'session-child'
        ? { ctx: {}, session: { getSnapshot: () => ({ removed: false, blank: false, subagent: null }) } }
        : undefined,
    },
    uiConversation: {
      interactions: {
        register: (definition: Record<string, unknown>) => {
          interactions.push(definition)
          return () => {}
        },
      },
    },
    conversation: {
      input: {
        for: () => ({ insertQuote, state: { getSnapshot: () => ({ phase: 'plain' }) } }),
      },
    },
    shortcuts: {
      platform,
      registerFixed: (command: Record<string, unknown>) => {
        fixedCommands.push(command)
        return () => {}
      },
      observeFixedInput: (listener: (input: FixedInput) => void) => {
        keyListeners.push(listener)
        return () => {}
      },
    },
    slots: {
      inject: (_key: string, callback: () => () => void) => {
        const dispose = callback()
        effects.push(dispose)
        return () => {}
      },
      register: (options: Record<string, unknown>) => {
        slotOptions.push(options)
        return () => {}
      },
    },
    locale: { bind: () => (key: string) => key },
    sidebarRight: {
      openResourceIn,
      tabsIn: () => [],
      active: () => activeTab,
      mounted: { getSnapshot: () => 'session-source' },
    },
    sidebarRightTabs: {
      register: (definition: Record<string, unknown>) => {
        tabDefinitions.push(definition)
        return () => {}
      },
    },
    effect: (callback: () => (() => void) | void) => {
      const dispose = callback()
      if (typeof dispose === 'function') effects.push(dispose)
    },
  } as unknown as Parameters<typeof mountSideChatEnhancements>[0]
  return {
    ctx, tabDefinitions, slotOptions, fork, rename, openResourceIn, fixedCommands, rows, interactions, insertQuote,
    setActive: (tab) => { activeTab = tab },
    emitKey: (overrides = {}) => {
      const consume = vi.fn()
      const { modal = null, region = 'page', ...gestureOverrides } = overrides
      const gesture = {
        code: 'Semicolon', meta: platform === 'macos', control: platform !== 'macos',
        alt: false, shift: false, repeat: false, composing: false, defaultPrevented: false,
        ...gestureOverrides,
      }
      for (const listener of keyListeners) listener({ type: 'keydown', gesture, context: { modal, region }, consume })
      return consume
    },
  }
}

describe('mountSideChatEnhancements', () => {
  it('declares one guide card after New terminal and one fixed Command+; action', () => {
    const { ctx, tabDefinitions, fixedCommands } = fakeClient()
    mountSideChatEnhancements(ctx)
    expect(tabDefinitions).toHaveLength(1)
    expect(tabDefinitions[0]).toMatchObject({ id: PLUGIN_ID, kind: PLUGIN_KIND })
    const guide = (tabDefinitions[0] as { guide: readonly { id: string; order: number }[] }).guide
    expect(guide).toHaveLength(1)
    expect(guide[0]).toMatchObject({ id: 'new', order: 30 })

    expect(fixedCommands).toHaveLength(1)
    expect(fixedCommands[0]).toMatchObject({
      id: 'sidechat.new',
      keys: ['⌘', ';'],
      bindings: [{ code: 'Semicolon', modifiers: ['primary'] }],
      group: 'application',
    })
  })

  it('starts a side chat from the card, including its default title', async () => {
    const { ctx, slotOptions, fork, rename, openResourceIn } = fakeClient()
    mountSideChatEnhancements(ctx)
    const guideSlot = slotOptions.find(slot => slot.name === 'sidebar.right.tab.guide.entry')
    expect(guideSlot).toMatchObject({ name: 'sidebar.right.tab.guide.entry', key: PLUGIN_ID })

    const inject = guideSlot!.inject as (sessionId: string) => { open: () => void; canStart: boolean; installCopy: { action: string } }
    expect(inject('session-source').installCopy.action).toBe('installAction')
    expect(inject('session-source').canStart).toBe(true)
    inject('session-source').open()
    await vi.waitFor(() => { expect(rename).toHaveBeenCalledTimes(1) })
    expect(fork).toHaveBeenCalledWith({ sessionId: 'session-source' })
    expect(rename).toHaveBeenCalledWith({ sessionId: 'session-child', title: 'Side chat' })
    // The tab is revealed before the rename round trip settles.
    expect(openResourceIn.mock.invocationCallOrder[0]).toBeLessThan(rename.mock.invocationCallOrder[0]!)
    expect(openResourceIn).toHaveBeenCalledWith(
      'session-source',
      'dsh-resource://sidechat/session/session-child',
      { kind: 'sidechat' },
    )
  })

  it('handles Command+; as a fixed input and consumes it', async () => {
    const { ctx, fork, emitKey } = fakeClient()
    mountSideChatEnhancements(ctx)
    const consume = emitKey()
    await vi.waitFor(() => { expect(fork).toHaveBeenCalledOnce() })
    expect(consume).toHaveBeenCalledOnce()
  })

  it('passes the fixed shortcut on blank sessions, modals, terminals and other keys', async () => {
    for (const [setup, gesture] of [
      ['blank', {}],
      ['modal', { modal: 'settings' }],
      ['terminal', { region: 'terminal' }],
      ['other key', { code: 'KeyB' }],
    ] as const) {
      const { ctx, fork, emitKey, rows } = fakeClient()
      if (setup === 'blank') rows['session-source'] = { blank: true }
      mountSideChatEnhancements(ctx)
      const consume = emitKey(gesture)
      expect(fork).not.toHaveBeenCalled()
      expect(consume).not.toHaveBeenCalled()
    }
  })

  it('ignores incomplete or already translated key gestures', async () => {
    for (const gesture of [
      { meta: false, control: false },
      { meta: false, control: true },
      { alt: true },
      { shift: true },
      { repeat: true },
      { composing: true },
      { defaultPrevented: true },
    ] as const) {
      const { ctx, fork, emitKey } = fakeClient()
      mountSideChatEnhancements(ctx)
      const consume = emitKey(gesture)
      expect(fork).not.toHaveBeenCalled()
      expect(consume).not.toHaveBeenCalled()
    }
  })

  it('accepts the shortcut from an editable region', async () => {
    const { ctx, fork, emitKey } = fakeClient()
    mountSideChatEnhancements(ctx)
    const consume = emitKey({ region: 'editable' })
    await vi.waitFor(() => { expect(fork).toHaveBeenCalledOnce() })
    expect(consume).toHaveBeenCalledOnce()
  })

  it('registers the Ask sidechat interaction and both selection slots', () => {
    const { ctx, interactions, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    expect(interactions[0]).toMatchObject({ id: 'sidechat.ask' })
    const askSlots = slotOptions.filter(slot => slot.name === 'conversation.chat.text-interaction')
    expect(askSlots).toHaveLength(2)
    expect(askSlots[0]).toMatchObject({ key: 'quote', priority: -1 })
    expect(askSlots[1]).toMatchObject({ key: 'sidechat.ask' })
  })

  it('falls a selected quote into the new side chat composer', async () => {
    const { ctx, slotOptions, insertQuote } = fakeClient()
    mountSideChatEnhancements(ctx)
    const slot = slotOptions.find(entry => entry.name === 'conversation.chat.text-interaction' && entry.key === 'quote')
    const inject = slot!.inject as (sessionId: string) => { ask: (text: string) => Promise<void> }
    await inject('session-source').ask('quoted text')
    expect(insertQuote).toHaveBeenCalledWith('quoted text')
  })

  it('registers the General interaction settings item and the failure toast', () => {
    const { ctx, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    expect(slotOptions.some(slot => slot.name === 'settings.general.group.interaction.item' && slot.id === SETTINGS_NAMESPACE)).toBe(true)
    expect(slotOptions.some(slot => slot.name === 'shell.overlay' && slot.id === `${SETTINGS_NAMESPACE}.toast`)).toBe(true)
    expect(slotOptions.some(slot => slot.name === 'plugins.bundle.config' && slot.key === PLUGIN_ID)).toBe(true)
  })

  it('only offers Ask from main conversations, not from a side chat', () => {
    const { ctx, slotOptions, rows } = fakeClient()
    rows['session-side'] = { blank: false, origin: 'side' }
    mountSideChatEnhancements(ctx)
    const slot = slotOptions.find(entry => entry.name === 'conversation.chat.text-interaction' && entry.key === 'quote')
    const inject = slot!.inject as (sessionId: string) => { canAsk: boolean }
    expect(inject('session-source').canAsk).toBe(true)
    expect(inject('session-side').canAsk).toBe(false)
  })

  it('quotes into the active side chat instead of forking a new one', async () => {
    const { ctx, slotOptions, fork, insertQuote, setActive } = fakeClient()
    setActive({ kind: 'sidechat', contentId: 'dsh-resource://sidechat/session/session-child' })
    mountSideChatEnhancements(ctx)
    const slot = slotOptions.find(entry => entry.name === 'conversation.chat.text-interaction' && entry.key === 'quote')
    const inject = slot!.inject as (sessionId: string) => { ask: (text: string) => Promise<void> }
    await inject('session-source').ask('quoted text')
    expect(fork).not.toHaveBeenCalled()
    expect(insertQuote).toHaveBeenCalledWith('quoted text')
  })

  it('uses Ctrl on Windows and keeps the keycaps in sync', async () => {
    const { ctx, fixedCommands, fork, emitKey } = fakeClient('windows')
    mountSideChatEnhancements(ctx)
    expect(fixedCommands[0]).toMatchObject({ keys: ['Ctrl', ';'] })
    const consume = emitKey()
    await vi.waitFor(() => { expect(fork).toHaveBeenCalledOnce() })
    expect(consume).toHaveBeenCalledOnce()
  })
})

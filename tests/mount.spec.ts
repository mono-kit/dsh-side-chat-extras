/** Mounting registers the guide card and the Command+; shortcut. */
import { describe, expect, it, vi } from 'vitest'
import { mountSideChatExtras } from '../src/client/mount.ts'
import { PLUGIN_ID, PLUGIN_KIND } from '../src/types.ts'

/** Collect the registrations one mount performs against a fake Client context. */
function fakeClient(): {
  readonly ctx: Parameters<typeof mountSideChatExtras>[0]
  readonly tabDefinitions: Readonly<Record<string, unknown>>[]
  readonly slotOptions: Readonly<Record<string, unknown>>[]
  readonly fork: ReturnType<typeof vi.fn>
  readonly rename: ReturnType<typeof vi.fn>
  readonly openResourceIn: ReturnType<typeof vi.fn>
  readonly shortcutCommands: Readonly<Record<string, unknown>>[]
  readonly rows: Record<string, unknown>
} {
  const tabDefinitions: Record<string, unknown>[] = []
  const slotOptions: Record<string, unknown>[] = []
  const shortcutCommands: Record<string, unknown>[] = []
  const effects: (() => void)[] = []
  const rows: Record<string, unknown> = { 'session-child': {}, 'session-source': { blank: false } }
  const fork = vi.fn(async (_request: { sessionId: string }) => ({ ok: true as const, value: { sessionId: 'session-child' as never } }))
  const rename = vi.fn(async () => ({ ok: true as const, value: { title: 'Side chat' } }))
  const openResourceIn = vi.fn()
  const ctx = {
    remote: { sidechat: { fork }, session: { rename } },
    sessions: {
      list: {
        getSnapshot: () => ({ byId: rows }),
        subscribe: () => () => {},
      },
    },
    shortcuts: {
      catalog: { getSnapshot: () => [], subscribe: () => () => {} },
      register: (command: Record<string, unknown>) => {
        shortcutCommands.push(command)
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
  } as unknown as Parameters<typeof mountSideChatExtras>[0]
  return { ctx, tabDefinitions, slotOptions, fork, rename, openResourceIn, shortcutCommands, rows }
}

describe('mountSideChatExtras', () => {
  it('declares one guide card after New terminal and one Command+; shortcut', () => {
    const { ctx, tabDefinitions, shortcutCommands } = fakeClient()
    mountSideChatExtras(ctx)
    expect(tabDefinitions).toHaveLength(1)
    expect(tabDefinitions[0]).toMatchObject({ id: PLUGIN_ID, kind: PLUGIN_KIND })
    const guide = (tabDefinitions[0] as { guide: readonly { id: string; order: number }[] }).guide
    expect(guide).toHaveLength(1)
    expect(guide[0]).toMatchObject({ id: 'new', order: 30 })

    expect(shortcutCommands).toHaveLength(1)
    expect(shortcutCommands[0]).toMatchObject({ id: 'sidechat.new', regions: ['page', 'editable'] })
    const defaults = shortcutCommands[0]!.defaults as Record<string, { code: string; modifiers: readonly string[] }>
    expect(defaults['web:macos']).toEqual({ code: 'Semicolon', modifiers: ['primary'] })
  })

  it('starts a side chat from the card, including its default title', async () => {
    const { ctx, slotOptions, fork, rename, openResourceIn } = fakeClient()
    mountSideChatExtras(ctx)
    expect(slotOptions).toHaveLength(1)
    expect(slotOptions[0]).toMatchObject({ name: 'sidebar.right.tab.guide.entry', key: PLUGIN_ID })

    const inject = slotOptions[0]!.inject as (sessionId: string) => { open: () => void }
    inject('session-source').open()
    await vi.waitFor(() => { expect(openResourceIn).toHaveBeenCalledTimes(1) })
    expect(fork).toHaveBeenCalledWith({ sessionId: 'session-source' })
    expect(rename).toHaveBeenCalledWith({ sessionId: 'session-child', title: 'Side chat' })
    expect(openResourceIn).toHaveBeenCalledWith(
      'session-source',
      'dsh-resource://sidechat/session/session-child',
      { kind: 'sidechat' },
    )
  })

  it('resolves the shortcut only for an on-screen main Session with content', () => {
    const { ctx, shortcutCommands } = fakeClient()
    mountSideChatExtras(ctx)
    const resolve = shortcutCommands[0]!.resolve as (context: { modal: string | null }) => { status: string }
    expect(resolve({ modal: 'settings' })).toEqual({ status: 'pass' })
    expect(resolve({ modal: null })).toMatchObject({ status: 'handled' })

    const blank = fakeClient()
    blank.rows['session-source'] = { blank: true }
    mountSideChatExtras(blank.ctx)
    const blankResolve = blank.shortcutCommands[0]!.resolve as (context: { modal: string | null }) => { status: string }
    expect(blankResolve({ modal: null })).toEqual({ status: 'pass' })
  })
})

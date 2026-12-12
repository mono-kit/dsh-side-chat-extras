/** apply registers copy and mounts the UI only after the official Remote activates. */
import { describe, expect, it, vi } from 'vitest'
import { apply } from '../src/client/index.ts'
import type { ClientContext } from '../src/client/context.ts'

/** Build a fake root whose scoped injection runs immediately. */
function fakeRoot(mountOfficial = true): {
  readonly ctx: ClientContext
  readonly registeredLocales: string[]
  readonly tabDefinitions: Readonly<Record<string, unknown>>[]
} {
  const registeredLocales: string[] = []
  const tabDefinitions: Record<string, unknown>[] = []
  const ctx = {
    get: (name: string) => name === 'remote.sidechat' ? {} : undefined,
    remote: { sidechat: { fork: vi.fn() }, session: { rename: vi.fn() } },
    slots: {
      inject: () => () => {},
      register: () => () => {},
    },
    locale: {
      register: (_namespace: string, locale: string) => {
        registeredLocales.push(locale)
        return () => {}
      },
      bind: () => (key: string) => key,
    },
    sidebarRightTabs: {
      register: (definition: Record<string, unknown>) => {
        tabDefinitions.push(definition)
        return () => {}
      },
    },
    sessions: {
      list: {
        getSnapshot: () => ({ byId: {} }),
        subscribe: () => () => {},
      },
      binding: () => undefined,
    },
    uiConversation: { interactions: { register: () => () => {} } },
    conversation: { input: { for: () => ({ insertQuote: () => true, state: { getSnapshot: () => ({ phase: 'plain' }) } }) } },
    shortcuts: {
      platform: 'macos',
      registerFixed: () => () => {},
      observeFixedInput: () => () => {},
    },
    sidebarRight: { openResource: vi.fn(), openResourceIn: vi.fn(), mounted: { getSnapshot: () => undefined } },
    effect: (callback: () => (() => void) | void) => { callback() },
    inject: (dependencies: readonly string[], callback: (scope: ClientContext) => void) => {
      expect(dependencies).toEqual(['remote.sidechat', 'remote.session'])
      if (mountOfficial) callback(ctx)
      return Object.assign(Promise.resolve(), { dispose: async () => {} })
    },
  } as unknown as ClientContext
  return { ctx, registeredLocales, tabDefinitions }
}

describe('apply', () => {
  it('mounts the fallback shell when the official plugin never arrives', async () => {
    const { ctx, tabDefinitions } = fakeRoot(false)
    const dispose = await apply(ctx)
    expect(tabDefinitions).toHaveLength(1)
    await dispose()
  })

  it('registers every locale dictionary and mounts the guide card', async () => {
    const { ctx, registeredLocales, tabDefinitions } = fakeRoot()
    const dispose = await apply(ctx)
    expect(registeredLocales).toEqual(['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt'])
    expect(tabDefinitions).toHaveLength(1)
    await dispose()
  })
})

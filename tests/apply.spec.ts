/** apply registers copy and mounts the UI only after the official Remote activates. */
import { describe, expect, it, vi } from 'vitest'
import { apply } from '../src/client/index.ts'
import type { ClientContext, ScopedActivation } from '../src/client/context.ts'

/** Build a fake root whose scoped injection runs immediately. */
function fakeRoot(): {
  readonly ctx: ClientContext
  readonly registeredLocales: string[]
  readonly tabDefinitions: Readonly<Record<string, unknown>>[]
} {
  const registeredLocales: string[] = []
  const tabDefinitions: Record<string, unknown>[] = []
  const ctx: ClientContext = {
    remote: { sidechat: { fork: vi.fn() } },
    slots: {
      inject: () => () => {},
      register: () => () => {},
    },
    locale: {
      register: (_namespace, locale) => {
        registeredLocales.push(locale)
        return () => {}
      },
      bind: () => (key: string) => key,
    },
    sidebarRight: { openResource: vi.fn(), openResourceIn: vi.fn() },
    sessions: {
      list: {
        getSnapshot: () => ({ byId: {} }),
        subscribe: () => () => {},
      },
    } as never,
    sidebarRightTabs: {
      register: (definition) => {
        tabDefinitions.push(definition)
        return () => {}
      },
    },
    effect: (callback) => { callback() },
    inject: (dependencies, callback): ScopedActivation => {
      expect(dependencies).toEqual(['remote.sidechat'])
      callback(ctx)
      return Object.assign(Promise.resolve(), { dispose: async () => {} })
    },
  }
  return { ctx, registeredLocales, tabDefinitions }
}

describe('apply', () => {
  it('registers every locale dictionary and mounts the guide card', async () => {
    const { ctx, registeredLocales, tabDefinitions } = fakeRoot()
    const dispose = await apply(ctx)
    expect(registeredLocales).toEqual(['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt'])
    expect(tabDefinitions).toHaveLength(1)
    await dispose()
  })
})

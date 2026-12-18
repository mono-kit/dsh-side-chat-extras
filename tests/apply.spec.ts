/** apply registers copy and the remaining shell UI, and tracks official availability. */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apply } from '../src/client/index.ts'
import { officialSideChat, OFFICIAL_PACKAGE, OFFICIAL_VERSION } from '../src/client/install-guide/state.ts'
import { officialSideChatGuide } from '../src/client/install-guide/guide-state.ts'
import { officialSideChatHealth } from '../src/client/install-guide/health.ts'
import { sideChatNotices } from '../src/client/install-guide/notices.ts'
import type { ClientContext } from '../src/client/context.ts'

/** Build a fake root with the minimal services that apply consumes. */
function fakeRoot(hasOfficial = true, manager?: unknown): {
  readonly ctx: ClientContext
  readonly registeredLocales: string[]
  readonly slotOptions: Readonly<Record<string, unknown>>[]
  readonly disposeRemote: ReturnType<typeof vi.fn>
  readonly onConnectionReset: ReturnType<typeof vi.fn>
} {
  const registeredLocales: string[] = []
  const slotOptions: Record<string, unknown>[] = []
  const disposeRemote = vi.fn(() => () => {})
  const onConnectionReset = vi.fn((_event: string, _listener: () => void) => () => {})
  const ctx = {
    get: (name: string) => name === 'remote.sidechat' ? (hasOfficial ? {} : undefined) : name === 'remote.pluginManager' ? manager : undefined,
    remote: { $on: disposeRemote },
    sidebarRightTabs: { register: () => () => {} },
    slots: {
      inject: (_key: string, callback: () => () => void) => {
        callback()
        return () => {}
      },
      register: (options: Record<string, unknown>) => {
        slotOptions.push(options)
        return () => {}
      },
    },
    locale: {
      register: (_namespace: string, locale: string) => {
        registeredLocales.push(locale)
        return () => {}
      },
      bind: () => (key: string) => key,
    },
    effect: (callback: () => (() => void) | void) => { callback() },
    on: onConnectionReset,
    logger: { warn: vi.fn() },
  } as unknown as ClientContext
  return { ctx, registeredLocales, slotOptions, disposeRemote, onConnectionReset }
}

beforeEach(() => {
  officialSideChat.reset()
  officialSideChatGuide.reset()
  officialSideChatHealth.reset()
  sideChatNotices.dismiss()
})

describe('apply', () => {
  it('mounts the status panel, feedback toast, install guide and add-menu rows while the official plugin is absent', async () => {
    const { ctx, slotOptions } = fakeRoot(false)
    const dispose = await apply(ctx)
    expect(slotOptions.map(slot => slot.name).sort()).toEqual(['plugins.bundle.config', 'shell.overlay', 'shell.overlay', 'sidebar.right.tab.add.actions', 'sidebar.right.tab.guide.entry'])
    expect(slotOptions.some(slot => slot.name === 'conversation.chat.selection-actions')).toBe(false)
    expect(slotOptions.some(slot => slot.name === 'settings.general.group.interaction.item')).toBe(false)
    await dispose()
  })

  it('opens the install guide from the one-time missing-plugin prompt', async () => {
    vi.useFakeTimers()
    const manager = { listBundles: async () => ({ ok: true as const, value: [] }) }
    const { ctx } = fakeRoot(false, manager)
    try {
      const dispose = await apply(ctx)
      await vi.advanceTimersByTimeAsync(1500)
      const notice = sideChatNotices.getSnapshot()
      expect(notice?.text).toBe('installHint')
      expect(officialSideChatGuide.getSnapshot()).toBe(false)
      notice?.action?.onClick()
      expect(officialSideChatGuide.getSnapshot()).toBe(true)
      expect(sideChatNotices.getSnapshot()).toBeNull()
      await dispose()
    } finally {
      vi.useRealTimers()
      officialSideChatGuide.reset()
      sideChatNotices.dismiss()
    }
  })

  it('prompts when the installed official plugin is disabled', async () => {
    vi.useFakeTimers()
    const manager = {
      listBundles: async () => ({ ok: true as const, value: [{
        name: OFFICIAL_PACKAGE, installed: true, enabled: false, version: OFFICIAL_VERSION,
        installTarget: { spec: OFFICIAL_PACKAGE, version: OFFICIAL_VERSION },
      }] }),
    }
    const { ctx } = fakeRoot(false, manager)
    try {
      const dispose = await apply(ctx)
      await vi.advanceTimersByTimeAsync(1500)
      expect(sideChatNotices.getSnapshot()?.text).toBe('installPromptDisabled')
      await dispose()
    } finally {
      vi.useRealTimers()
      officialSideChatGuide.reset()
      sideChatNotices.dismiss()
    }
  })

  it('detects a version mismatch even while an older official Remote is active', async () => {
    vi.useFakeTimers()
    const manager = {
      listBundles: async () => ({ ok: true as const, value: [{
        name: OFFICIAL_PACKAGE, installed: true, enabled: true, version: '0.2.3-alpha.4',
        installTarget: { spec: OFFICIAL_PACKAGE, version: OFFICIAL_VERSION },
      }] }),
    }
    const { ctx } = fakeRoot(true, manager)
    try {
      const dispose = await apply(ctx)
      await vi.advanceTimersByTimeAsync(1500)
      expect(sideChatNotices.getSnapshot()?.text).toBe('installPromptOutdated')
      await dispose()
    } finally {
      vi.useRealTimers()
      officialSideChatGuide.reset()
      sideChatNotices.dismiss()
    }
  })

  it('registers every locale dictionary and marks the official Remote available', async () => {
    const { ctx, registeredLocales, disposeRemote, onConnectionReset } = fakeRoot()
    const dispose = await apply(ctx)
    expect(registeredLocales).toEqual(['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt'])
    expect(disposeRemote).toHaveBeenCalledWith('plugin-manager/changed', expect.any(Function))
    expect(onConnectionReset).toHaveBeenCalledWith('connection/reset', expect.any(Function))
    expect(officialSideChat.getSnapshot().status).toBe('available')
    await dispose()
  })
})

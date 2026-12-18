/** The install-guide feature owns its UI registrations and its health-driven Start-page entry. */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { startInstallGuideFeature } from '../src/client/install-guide/index.ts'
import { officialSideChatHealth } from '../src/client/install-guide/health.ts'
import { officialSideChat } from '../src/client/install-guide/state.ts'
import { sideChatNotices } from '../src/client/install-guide/notices.ts'

/** Fake root context recording the feature's last registrations. */
function fakeContext(): {
  readonly ctx: Parameters<typeof startInstallGuideFeature>[0]
  readonly slotOptions: Readonly<Record<string, unknown>>[]
  readonly guideTypes: readonly Record<string, unknown>[]
  readonly guideDisposals: readonly ReturnType<typeof vi.fn>[]
} {
  const slotOptions: Record<string, unknown>[] = []
  const guideTypes: Record<string, unknown>[] = []
  const guideDisposals: ReturnType<typeof vi.fn>[] = []
  const ctx = {
    get: () => undefined,
    remote: { $on: () => () => {} },
    on: () => () => {},
    sidebarRightTabs: {
      register: (definition: Record<string, unknown>) => {
        guideTypes.push(definition)
        const dispose = vi.fn()
        guideDisposals.push(dispose)
        return dispose
      },
    },
    slots: {
      inject: (_key: string, callback: () => () => void) => { callback(); return () => {} },
      register: (options: Record<string, unknown>) => { slotOptions.push(options); return () => {} },
    },
    effect: (callback: () => (() => void) | void) => { callback() },
    logger: { warn: vi.fn() },
  } as unknown as Parameters<typeof startInstallGuideFeature>[0]
  return { ctx, slotOptions, guideTypes, guideDisposals }
}

beforeEach(() => {
  officialSideChat.reset()
  officialSideChatHealth.reset()
  sideChatNotices.dismiss()
})

describe('startInstallGuideFeature', () => {
  it('registers the Plugins panel, toast, guide overlay and guide-entry slot', () => {
    const { ctx, slotOptions } = fakeContext()
    const dispose = startInstallGuideFeature(ctx, key => key)
    expect(slotOptions.map(slot => slot.name).sort()).toEqual([
      'plugins.bundle.config', 'shell.overlay', 'shell.overlay', 'sidebar.right.tab.guide.entry',
    ])
    expect(slotOptions.find(slot => slot.name === 'shell.overlay' && slot.id !== 'monozx-sidechat-enhancements.toast')).toMatchObject({
      id: 'monozx-sidechat-enhancements.install-guide',
    })
    dispose()
  })

  it('registers the Start-page card only while the official plugin needs attention', () => {
    const { ctx, guideTypes, guideDisposals } = fakeContext()
    const dispose = startInstallGuideFeature(ctx, key => key)
    expect(guideTypes).toHaveLength(0)

    officialSideChatHealth.set('disabled')
    expect(guideTypes).toHaveLength(1)
    expect(guideTypes[0]).toMatchObject({
      kind: 'monozx.sidechat-install-guide',
      guide: [expect.objectContaining({ id: 'open', order: 45 })],
    })

    officialSideChatHealth.set(null)
    expect(guideDisposals[0]).toHaveBeenCalledTimes(1)

    officialSideChatHealth.set('outdated')
    expect(guideTypes).toHaveLength(2)
    dispose()
  })
})

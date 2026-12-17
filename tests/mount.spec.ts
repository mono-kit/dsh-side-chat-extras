/** Mounting registers only the companion bundle's remaining shell contributions. */
import { describe, expect, it } from 'vitest'
import { mountSideChatEnhancements } from '../src/client/mount.ts'
import { PLUGIN_ID } from '../src/types.ts'

/** Collect the registrations one mount performs against a fake Client context. */
function fakeClient(): {
  readonly ctx: Parameters<typeof mountSideChatEnhancements>[0]
  readonly slotOptions: Readonly<Record<string, unknown>>[]
} {
  const slotOptions: Record<string, unknown>[] = []
  const ctx = {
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
    locale: { bind: () => (key: string) => key },
    effect: (callback: () => (() => void) | void) => { callback() },
  } as unknown as Parameters<typeof mountSideChatEnhancements>[0]
  return { ctx, slotOptions }
}

describe('mountSideChatEnhancements', () => {
  it('registers only the official-plugin status panel and feedback toast', () => {
    const { ctx, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    expect(slotOptions.map(slot => slot.name).sort()).toEqual(['plugins.bundle.config', 'shell.overlay'])
    expect(slotOptions.find(slot => slot.name === 'plugins.bundle.config')).toMatchObject({ key: PLUGIN_ID })
    expect(slotOptions.find(slot => slot.name === 'shell.overlay')).toMatchObject({
      id: 'monozx-sidechat-enhancements.toast',
    })
  })

  it('does not register duplicate guide, setting, shortcut, or selection-surface contributions', () => {
    const { ctx, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    const names = slotOptions.map(slot => slot.name)
    expect(names).not.toContain('settings.general.group.interaction.item')
    expect(names).not.toContain('sidebar.right.tab.guide.entry')
    expect(names).not.toContain('conversation.chat.selection-actions')
    expect(names).not.toContain('conversation.chat.text-interaction')
  })
})

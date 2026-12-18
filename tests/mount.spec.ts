/** Mounting registers the remaining side-chat enhancements outside the install guide. */
import { describe, expect, it } from 'vitest'
import { mountSideChatEnhancements } from '../src/client/mount.ts'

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
    effect: (callback: () => (() => void) | void) => { callback() },
  } as unknown as Parameters<typeof mountSideChatEnhancements>[0]
  return { ctx, slotOptions }
}

describe('mountSideChatEnhancements', () => {
  it('registers only the closed-sidechat add-menu rows', () => {
    const { ctx, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    expect(slotOptions.map(slot => slot.name)).toEqual(['sidebar.right.tab.add.actions'])
    expect(slotOptions[0]).toMatchObject({ id: 'sidechat.closed-history', order: 10 })
  })

  it('leaves the install guide and legacy contributions to their own features', () => {
    const { ctx, slotOptions } = fakeClient()
    mountSideChatEnhancements(ctx)
    const names = slotOptions.map(slot => slot.name)
    expect(names).not.toContain('plugins.bundle.config')
    expect(names).not.toContain('shell.overlay')
    expect(names).not.toContain('sidebar.right.tab.guide.entry')
    expect(names).not.toContain('settings.general.group.interaction.item')
    expect(names).not.toContain('conversation.chat.selection-actions')
  })
})

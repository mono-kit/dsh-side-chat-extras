/** Runtime migration of the official sidechat shortcut from its broken Web default. */
import { describe, expect, it, vi } from 'vitest'
import { installSidechatShortcutSetting } from '../src/client/sidechat-shortcut-setting.ts'
import type { ClientContext } from '../src/client/context.ts'

interface Binding {
  code: string
  modifiers: string[]
}

interface CatalogRow {
  id: string
  binding: Binding | null
  modified: boolean
  issue: string | null
  conflicts: string[]
}

function shortcutContext(initial: CatalogRow, platform: 'macos' | 'windows' = 'macos'): {
  ctx: ClientContext
  edit: ReturnType<typeof vi.fn>
  setCatalog: (rows: CatalogRow[]) => void
} {
  let catalog = [initial]
  let config = { status: 'ready', revision: 'rev-1' }
  const listeners = new Set<() => void>()
  const emit = (): void => { for (const listener of listeners) listener() }
  const setCatalog = (rows: CatalogRow[]): void => {
    catalog = rows
    emit()
  }
  const edit = vi.fn(async (request: { binding?: Binding }) => {
    config = { status: 'ready', revision: 'rev-2' }
    catalog = [{
      ...initial,
      binding: { code: request.binding?.code ?? '', modifiers: ['shift', 'meta'] },
      modified: true,
    }]
    emit()
    return { status: 'saved', snapshot: config }
  })
  const ctx = {
    shortcuts: {
      runtime: 'web',
      platform,
      catalog: { getSnapshot: () => catalog, subscribe: (listener: () => void) => {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      } },
      config: { getSnapshot: () => config, subscribe: (listener: () => void) => {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      } },
      describeBinding: (binding: Binding) => ({
        binding: { code: binding.code, modifiers: ['shift', 'meta'] },
        keys: ['⇧', '⌘', ';'],
        issue: null,
        conflicts: [],
      }),
      edit,
    },
    logger: { warn: vi.fn() },
    effect: (callback: () => (() => void) | void) => { callback() },
  } as unknown as ClientContext
  return { ctx, edit, setCatalog }
}

const DEFAULT_ROW: CatalogRow = {
  id: 'sidechat.new',
  binding: { code: 'KeyS', modifiers: ['alt', 'meta'] },
  modified: false,
  issue: null,
  conflicts: [],
}

describe('official sidechat shortcut migration', () => {
  it('sets an unmodified broken default to Command+Shift+; once', async () => {
    const { ctx, edit } = shortcutContext({ ...DEFAULT_ROW })
    installSidechatShortcutSetting(ctx)
    await vi.waitFor(() => { expect(edit).toHaveBeenCalledOnce() })
    expect(edit).toHaveBeenCalledWith({
      type: 'set',
      id: 'sidechat.new',
      binding: { code: 'Semicolon', modifiers: ['primary', 'shift'] },
    }, 'rev-1')
  })

  it('does not overwrite a user-selected sidechat binding', () => {
    const { ctx, edit } = shortcutContext({
      ...DEFAULT_ROW,
      binding: { code: 'KeyK', modifiers: ['meta'] },
      modified: true,
    })
    installSidechatShortcutSetting(ctx)
    expect(edit).not.toHaveBeenCalled()
  })

  it('does nothing when the sidechat binding is already Command+Shift+;', () => {
    const { ctx, edit } = shortcutContext({
      ...DEFAULT_ROW,
      binding: { code: 'Semicolon', modifiers: ['shift', 'meta'] },
    })
    installSidechatShortcutSetting(ctx)
    expect(edit).not.toHaveBeenCalled()
  })

  it('is scoped to Web macOS', () => {
    const { ctx, edit } = shortcutContext({ ...DEFAULT_ROW }, 'windows')
    installSidechatShortcutSetting(ctx)
    expect(edit).not.toHaveBeenCalled()
  })

  it('reapplies when the user resets the override back to the broken default', async () => {
    const { ctx, edit, setCatalog } = shortcutContext({
      ...DEFAULT_ROW,
      binding: { code: 'KeyK', modifiers: ['meta'] },
      modified: true,
    })
    installSidechatShortcutSetting(ctx)
    expect(edit).not.toHaveBeenCalled()
    setCatalog([{ ...DEFAULT_ROW }])
    await vi.waitFor(() => { expect(edit).toHaveBeenCalledOnce() })
  })
})

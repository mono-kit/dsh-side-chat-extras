/** The closed-sidechat add-menu rows reflect the documented filtering, ordering and status states. */
import { describe, expect, it, vi } from 'vitest'
import { act, create, type ReactTestInstance } from 'react-test-renderer'
import { MenuItemButton } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { SideChatAddTabMenu, sideChatIconState, type SideChatAddMenuProps } from '../src/client/sidechat/add-tab-menu.tsx'
import type { ClientContext } from '../src/client/context.ts'

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

interface Fixture {
  readonly props: SideChatAddMenuProps
  readonly dismiss: ReturnType<typeof vi.fn>
  readonly openResourceIn: ReturnType<typeof vi.fn>
}

function instanceText(node: ReactTestInstance | string): string {
  if (typeof node === 'string') return node
  return node.children.map(child => typeof child === 'string' ? child : instanceText(child)).join('')
}

function fixture(): Fixture {
  const dismiss = vi.fn()
  const openResourceIn = vi.fn()
  const sessions = {
    projectionsBySession: { main: { values: { sideConversations: ['a', 'b', 'c', 'd', 'missing'] } } },
    byId: {
      a: { displayTitle: 'alpha', updatedAt: 10, running: true },
      b: { displayTitle: 'beta', updatedAt: 20, running: true },
      c: { displayTitle: 'gamma', updatedAt: 30, running: false },
      d: { displayTitle: 'delta', updatedAt: 40, running: false },
    },
  }
  const openTabs = [
    {
      sessionId: 'main', tabId: 'tab-b', kind: 'sidechat',
      contentId: 'dsh-resource://sidechat/session/b',
    },
    {
      sessionId: 'other', tabId: 'tab-c', kind: 'sidechat',
      contentId: 'dsh-resource://sidechat/session/c',
    },
  ]
  const sidebar = { openTabs: { getSnapshot: () => openTabs, subscribe: () => () => {} }, openResourceIn }
  const ctx = { sidebarRight: sidebar } as unknown as ClientContext
  const props = {
    ctx, sessionId: 'main', dismiss,
    useSessions: (select: (value: typeof sessions) => unknown) => select(sessions),
    useWorkspaces: (select: (value: { archivedSessionIds: readonly string[] }) => unknown) =>
      select({ archivedSessionIds: ['d'] }),
    useSessionStatus: (select: (value: Map<string, unknown>) => unknown) =>
      select(new Map<string, unknown>([
        ['a', { pendingInteraction: undefined, running: true }],
        ['c', { pendingInteraction: { kind: 'plan-review' }, running: false }],
      ])),
  } as unknown as SideChatAddMenuProps
  return { props, dismiss, openResourceIn }
}

describe('SideChatAddTabMenu', () => {
  it('lists only closed, unarchived sidechat children of the current main session, newest first', async () => {
    const { props } = fixture()
    let root: ReturnType<typeof create> | undefined
    await act(async () => { root = create(<SideChatAddTabMenu {...props} />) })
    const rows = root!.root.findAllByType(MenuItemButton)
    expect(rows.map(row => instanceText(row))).toEqual(['gamma', 'alpha'])
    await act(async () => { root!.unmount() })
  })

  it('reopens the selected child in the current session and dismisses the menu', async () => {
    const { props, dismiss, openResourceIn } = fixture()
    let root: ReturnType<typeof create> | undefined
    await act(async () => { root = create(<SideChatAddTabMenu {...props} />) })
    const rows = root!.root.findAllByType(MenuItemButton)
    await act(async () => { rows[0]?.props.onSelect() })
    expect(dismiss).toHaveBeenCalledOnce()
    expect(openResourceIn).toHaveBeenCalledWith(
      'main', 'dsh-resource://sidechat/session/c', { kind: 'sidechat' },
    )
    await act(async () => { root!.unmount() })
  })

  it('renders no rows when every child is open, archived, or has no summary', async () => {
    const { props } = fixture()
    const crowded = {
      ...props,
      useSessions: (select: (value: unknown) => unknown) => select({
        projectionsBySession: { main: { values: { sideConversations: ['b', 'd', 'missing'] } } },
        byId: { b: { displayTitle: 'beta', updatedAt: 1, running: false }, d: { displayTitle: 'delta', updatedAt: 2, running: false } },
      }),
    } as unknown as SideChatAddMenuProps
    let root: ReturnType<typeof create> | undefined
    await act(async () => { root = create(<SideChatAddTabMenu {...crowded} />) })
    expect(root!.toJSON()).toBeNull()
    await act(async () => { root!.unmount() })
  })
})

describe('sideChatIconState', () => {
  it('maps waiting interactions to warning, running to ongoing, and the rest to idle', () => {
    for (const kind of ['approval', 'plan-review', 'question']) {
      expect(sideChatIconState({ pendingInteraction: { kind } }, false)).toBe('warning')
    }
    expect(sideChatIconState({ running: true }, false)).toBe('ongoing')
    expect(sideChatIconState(undefined, true)).toBe('ongoing')
    expect(sideChatIconState(undefined, false)).toBe('idle')
  })
})

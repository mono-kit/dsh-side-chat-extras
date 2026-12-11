/** Side-conversation creation through the official experimental plugin. */

import {
  OFFICIAL_TAB_KIND, PENDING_TAB_KIND, sidechatAddress, sidechatSessionOf,
  type SessionRemote, type SessionsService, type SideChatRemote, type SidechatForkRequest,
} from '../types.ts'
import { nextSideChatOrdinal, reconcileSideChatOrdinals } from './title.ts'
import { sideChatTitleForIndex } from '../title.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  readonly remote: { readonly sidechat?: SideChatRemote; readonly session?: SessionRemote }
  readonly sessions: SessionsService
  readonly sidebarRight: {
    openResourceIn(sessionId: string, address: string, options?: { readonly kind?: string }): void
    tabsIn(sessionId: string): readonly { readonly id?: string; readonly kind: string; readonly contentId: string }[]
  }
  readonly logger?: { warn(message: string): void }
}

/** Creation queues per source Session, so rapid clicks cannot reuse one default title. */
const queues = new Map<string, Promise<unknown>>()

/** Default titles assigned by this client, ahead of the Session list propagating the rename. */
const assignedTitles = new Map<string, string>()

/** Per mount, the ordinal assigned to each open side chat tab of one source. */
const ordinalStates = new WeakMap<object, Map<string, Map<string, number>>>()

/**
 * Read this mount's ordinal ledger for one source.
 * @param host - host context identity; one mount keeps one ledger.
 * @param sourceId - source Session identity.
 * @returns mutable ordinal map; callers reconcile it before assigning.
 */
function ordinalLedger(host: NewSideChatHost, sourceId: string): Map<string, number> {
  let bySource = ordinalStates.get(host)
  if (bySource === undefined) {
    bySource = new Map()
    ordinalStates.set(host, bySource)
  }
  let ledger = bySource.get(sourceId)
  if (ledger === undefined) {
    ledger = new Map()
    bySource.set(sourceId, ledger)
  }
  return ledger
}

/** The Sidebar services used only for the loading placeholder. */
type PendingSidebar = {
  readonly openContent?: (kind: string, content: object, options: { readonly key: string }) => void
  readonly close?: (tabId: string) => void
}

/** Unique placeholder content key. */
function pendingKey(): string {
  const crypto = globalThis.crypto
  return `pending-${crypto.randomUUID()}`
}

/**
 * Open the loading tab synchronously, before the fork round trip starts.
 * @param host - host context with the right-Sidebar navigation.
 * @param sourceId - source Session identity.
 * @returns the placeholder key, or undefined when the Sidebar cannot open one.
 */
function openPendingTab(host: NewSideChatHost, sourceId: string): string | undefined {
  const sidebar = host.sidebarRight as unknown as PendingSidebar
  if (typeof sidebar.openContent !== 'function') return undefined
  const key = pendingKey()
  try {
    sidebar.openContent(PENDING_TAB_KIND, {}, { key })
    return key
  } catch (error) {
    host.logger?.warn(`side-chat-extras: could not open the loading tab (${String(error)})`)
    return undefined
  }
}

/**
 * Close this creation's loading tab, leaving the real sidechat tab alone.
 * @param host - host context with the right-Sidebar navigation.
 * @param sourceId - source Session identity.
 * @param key - placeholder content key.
 */
function closePendingTab(host: NewSideChatHost, sourceId: string, key: string | undefined): void {
  if (key === undefined) return
  const sidebar = host.sidebarRight as unknown as PendingSidebar
  if (typeof sidebar.close !== 'function') return
  const suffix = encodeURIComponent(key)
  const tab = host.sidebarRight.tabsIn(sourceId).find(entry => entry.kind === PENDING_TAB_KIND && entry.contentId.endsWith(suffix))
  if (tab?.id === undefined) return
  try {
    sidebar.close(tab.id)
  } catch (error) {
    host.logger?.warn(`side-chat-extras: could not close the loading tab (${String(error)})`)
  }
}

/**
 * Reconcile open-tab ordinals and reserve the next free one.
 * @param host - host context with the right-Sidebar navigation.
 * @param sourceId - source Session identity.
 * @returns the reserved ordinal and its default title.
 */
function planDefaultTitle(host: NewSideChatHost, sourceId: string): { ordinal: number; title: string } {
  const ledger = ordinalLedger(host, sourceId)
  const byId = host.sessions.list.getSnapshot().byId
  const openIds = openSideChatIds(host, sourceId)
  const ordinals = reconcileSideChatOrdinals(openIds, ledger, id => {
    const summary = byId[id] as { title?: string; displayTitle?: string } | undefined
    return summary?.title ?? summary?.displayTitle ?? assignedTitles.get(id)
  })
  ledger.clear()
  for (const [id, value] of ordinals) ledger.set(id, value)
  const ordinal = nextSideChatOrdinal(ordinals)
  return { ordinal, title: sideChatTitleForIndex(ordinal) }
}

/**
 * Read the open side chat child Sessions of one source and drop assignment
 * entries for tabs the user has closed.
 * @param host - host context with the right-Sidebar navigation.
 * @param sourceId - source Session identity.
 * @returns open child Session ids in tab order.
 */
function openSideChatIds(host: NewSideChatHost, sourceId: string): string[] {
  const ids: string[] = []
  for (const tab of host.sidebarRight.tabsIn(sourceId)) {
    if (tab.kind !== OFFICIAL_TAB_KIND) continue
    const id = sidechatSessionOf(tab.contentId)
    if (id !== undefined) ids.push(id)
  }
  for (const id of assignedTitles.keys()) if (!ids.includes(id)) assignedTitles.delete(id)
  return ids
}

/**
 * Run one creation after the previous creation for the same source settles.
 * @param key - source Session identity.
 * @param task - creation work.
 * @returns the task result.
 */
function serialize<T>(key: string, task: () => Promise<T>): Promise<T> {
  const previous = queues.get(key) ?? Promise.resolve()
  const next = previous.then(task, task)
  const tracked = next.catch(() => undefined)
  queues.set(key, tracked)
  void tracked.then(() => { if (queues.get(key) === tracked) queues.delete(key) })
  return next
}

/**
 * Wait until the Client lists the child Session. The tab's resource retain
 * requires the listing; the Host's event stream has no ordering against the
 * fork response, so the announcement (or a list refresh) can land after it.
 * @param sessions - client Session list service.
 * @param childId - Session identity returned by the fork.
 * @returns resolves once the listing contains the child.
 */
function listed(sessions: SessionsService, childId: string): Promise<void> {
  const { list } = sessions
  if (list.getSnapshot().byId[childId] !== undefined) return Promise.resolve()
  return new Promise((resolve) => {
    const unsubscribe = list.subscribe(() => {
      if (list.getSnapshot().byId[childId] === undefined) return
      unsubscribe()
      resolve()
    })
  })
}

/**
 * Give one new child its default title. A rename failure never blocks opening
 * the conversation; the next creation still derives a fresh index.
 * @param host - Client context with the Session Remote and Session list.
 * @param sourceId - source Session identity.
 * @param childId - forked child Session identity.
 * @returns resolves after the rename attempt.
 */
async function renameDefault(host: NewSideChatHost, sourceId: string, childId: string, ordinal: number, title: string): Promise<void> {
  ordinalLedger(host, sourceId).set(childId, ordinal)
  const session = host.remote.session
  if (session === undefined) return
  try {
    const result = await session.rename({ sessionId: childId as SidechatForkRequest['sessionId'], title })
    if (result.ok) assignedTitles.set(childId, title)
    else host.logger?.warn(`side-chat-extras: default title rename failed (${result.error.code})`)
  } catch (error) {
    host.logger?.warn(`side-chat-extras: default title rename failed (${String(error)})`)
  }
}

/** First-mount readiness of the shared conversation inside a sidechat tab. */
function observeSideChatContent(startedAt: number): void {
  if (typeof window === 'undefined') return
  const deadline = performance.now() + 8000
  const tick = (): void => {
    const ready = document.querySelector('[data-sidechat] [data-composer-input], [data-sidechat] [data-conversation-scroll]') !== null
    if (ready || performance.now() > deadline) {
      const timing = (globalThis as unknown as Record<string, unknown>).__sideChatTiming as Record<string, number> | undefined
      if (timing !== undefined) timing.contentMs = Math.round(performance.now() - startedAt)
      return
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/**
 * Fork a fresh side conversation from `sessionId` through the official plugin's
 * Remote, name it with the next default title, then reveal its right-Sidebar
 * tab. The official Host half records the child on its source, applies the
 * side-conversation fork semantics and enforces its refusals (blank source,
 * subagent source, side source); this bundle only names the source and opens
 * the result.
 * @param host - Client context carrying the Remote and Sidebar navigation.
 * @param sessionId - source Session identity.
 * @returns the new side conversation's Session identity.
 * @throws when the official plugin is not active or the fork is refused.
 */
export async function openNewSideChat(host: NewSideChatHost, sessionId: string): Promise<string> {
  return serialize(sessionId, async () => {
    const remote = host.remote.sidechat
    if (remote === undefined) {
      throw new Error('side chat: the official side conversation plugin is not active')
    }
    const pending = openPendingTab(host, sessionId)
    const startedAt = performance.now()
    try {
      const result = await remote.fork({ sessionId: sessionId as SidechatForkRequest['sessionId'] })
      if (!result.ok) {
        throw new Error(`side chat: the fork was refused (${result.error.code})`)
      }
      const childId = result.value.sessionId
      await listed(host.sessions, childId)
      // Reserve the lowest free ordinal from the tabs open now; the new tab
      // itself is not opened yet, so it cannot count itself.
      const { ordinal, title } = planDefaultTitle(host, sessionId)
      // Close the loading tab first so the real tab opens as the active one,
      // then reveal it. The rename must not sit on the perceived open path.
      closePendingTab(host, sessionId, pending)
      observeSideChatContent(startedAt)
      host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
      const openedAt = performance.now()
      if (typeof window !== 'undefined') {
        ;(globalThis as unknown as Record<string, unknown>).__sideChatTiming = {
          openMs: Math.round(openedAt - startedAt),
        }
      }
      await renameDefault(host, sessionId, childId, ordinal, title)
      return childId
    } finally {
      closePendingTab(host, sessionId, pending)
    }
  })
}

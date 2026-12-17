/** Side-conversation creation through the official experimental plugin. */

import {
  OFFICIAL_TAB_KIND, sidechatAddress, sidechatSessionOf,
  type SessionRemote, type SessionsService, type SideChatRemote, type SidechatForkRequest,
} from '../../types.ts'
import { nextSideChatOrdinal, reconcileSideChatOrdinals } from './title.ts'
import { sideChatSettings } from '../settings/store.ts'
import { sideChatTitleForIndex } from '../../title.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  /** Direct Remote namespaces, used by unit-test hosts. */
  readonly remote?: { readonly sidechat?: SideChatRemote; readonly session?: SessionRemote }
  /** Inject-free service lookup used by the root Client context. */
  readonly getService?: (name: string) => unknown
  readonly sessions: SessionsService
  readonly sidebarRight: {
    openResourceIn(sessionId: string, address: string, options?: { readonly kind?: string }): void
    tabsIn(sessionId: string): readonly { readonly kind: string; readonly contentId: string }[]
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

/** Read the source's ordinal ledger, preferring the Host-backed settings mirror. */
function readOrdinalLedger(host: NewSideChatHost, sourceId: string): Map<string, number> {
  if (sideChatSettings.isAttached) {
    return new Map(Object.entries(sideChatSettings.ordinalsFor(sourceId)))
  }
  return new Map(ordinalLedger(host, sourceId))
}

/** Persist the pruned ordinal ledger for one source. */
function persistOrdinalLedger(host: NewSideChatHost, sourceId: string, ordinals: ReadonlyMap<string, number>): void {
  if (sideChatSettings.isAttached) {
    sideChatSettings.setSourceOrdinals(sourceId, Object.fromEntries(ordinals))
    return
  }
  const ledger = ordinalLedger(host, sourceId)
  ledger.clear()
  for (const [id, value] of ordinals) ledger.set(id, value)
}

/** Persist one newly assigned child ordinal. */
function persistOrdinal(host: NewSideChatHost, sourceId: string, childId: string, ordinal: number): void {
  if (sideChatSettings.isAttached) {
    sideChatSettings.setOrdinal(sourceId, childId, ordinal)
    return
  }
  ordinalLedger(host, sourceId).set(childId, ordinal)
}

/**
 * Reconcile open-tab ordinals and reserve the next free one.
 * @param host - host context with the right-Sidebar navigation.
 * @param sourceId - source Session identity.
 * @returns the reserved ordinal and its default title.
 */
function planDefaultTitle(host: NewSideChatHost, sourceId: string): { ordinal: number; title: string } {
  const ledger = readOrdinalLedger(host, sourceId)
  const byId = host.sessions.list.getSnapshot().byId
  const openIds = openSideChatIds(host, sourceId)
  const ordinals = reconcileSideChatOrdinals(openIds, ledger, id => {
    const summary = byId[id] as { title?: string; displayTitle?: string } | undefined
    return summary?.title ?? summary?.displayTitle ?? assignedTitles.get(id)
  })
  persistOrdinalLedger(host, sourceId, ordinals)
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
  persistOrdinal(host, sourceId, childId, ordinal)
  const session = sessionRemoteOf(host)
  if (session === undefined) return
  try {
    const result = await session.rename({ sessionId: childId as SidechatForkRequest['sessionId'], title })
    if (result.ok) assignedTitles.set(childId, title)
    else host.logger?.warn(`sidechat-enhancements: default title rename failed (${result.error.code})`)
  } catch (error) {
    host.logger?.warn(`sidechat-enhancements: default title rename failed (${String(error)})`)
  }
}

/**
 * Resolve one Remote namespace without a direct `ctx.remote.*` property access,
 * which Cordis rejects on a context that did not declare that namespace.
 */
function remoteNamespace<T>(host: NewSideChatHost, name: string): T | undefined {
  const service = host.getService?.(name) as T | undefined
  if (service !== undefined) return service
  return undefined
}

/** The sidechat Remote from the inject-free lookup or the unit-test face. */
function sideChatRemoteOf(host: NewSideChatHost): SideChatRemote | undefined {
  return remoteNamespace<SideChatRemote>(host, 'remote.sidechat') ?? host.remote?.sidechat
}

/** The session Remote from the inject-free lookup or the unit-test face. */
function sessionRemoteOf(host: NewSideChatHost): SessionRemote | undefined {
  return remoteNamespace<SessionRemote>(host, 'remote.session') ?? host.remote?.session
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
    const remote = sideChatRemoteOf(host)
    if (remote === undefined) {
      throw new Error('side chat: the official side conversation plugin is not active')
    }
    const result = await remote.fork({ sessionId: sessionId as SidechatForkRequest['sessionId'] })
    if (!result.ok) {
      throw new Error(`side chat: the fork was refused (${result.error.code})`)
    }
    const childId = result.value.sessionId
    await listed(host.sessions, childId)
    // Reserve the lowest free ordinal from the tabs open now; the new tab
    // itself is not opened yet, so it cannot count itself.
    const { ordinal, title } = planDefaultTitle(host, sessionId)
    // Reveal the tab as soon as the listing allows retain, then rename. The
    // rename round trip must not sit on the perceived opening path.
    host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
    await renameDefault(host, sessionId, childId, ordinal, title)
    return childId
  })
}

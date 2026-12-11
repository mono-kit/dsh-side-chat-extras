/** Side-conversation creation through the official experimental plugin. */

import {
  OFFICIAL_TAB_KIND, sidechatAddress, sidechatSessionOf,
  type SessionRemote, type SessionsService, type SideChatRemote, type SidechatForkRequest,
} from '../types.ts'
import { nextOpenSideChatIndex } from './title.ts'
import { sideChatTitleForIndex } from '../title.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  readonly remote: { readonly sidechat?: SideChatRemote; readonly session?: SessionRemote }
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

function sideChatHasContent(host: NewSideChatHost, id: string): boolean {
  const binding = host.sessions.binding?.(id as never)
  if (binding === undefined) return false
  // A prompt call in this client is direct evidence of user content.
  if (binding.session.getSnapshot().promptAttempted) return true
  // After a reload, read the durable log instead: events after the fork seed's
  // inherited marker are this side chat's own conversation. The inherited
  // prefix (including the source's turn starts) must not count.
  let afterSeed = false
  for (const entry of binding.eventSource.getSnapshot().entries) {
    if (entry.type !== 'event') continue
    const event = entry.event
    if (event.type === 'session/end-seed') { afterSeed = true; continue }
    if (afterSeed && event.type === 'user/message' && event.data.source.kind === 'user') return true
  }
  return false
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
async function renameDefault(host: NewSideChatHost, sourceId: string, childId: string): Promise<void> {
  const session = host.remote.session
  if (session === undefined) return
  const ids = openSideChatIds(host, sourceId)
  const index = nextOpenSideChatIndex(host.sessions, ids, assignedTitles, id => sideChatHasContent(host, id))
  const title = sideChatTitleForIndex(index)
  try {
    const result = await session.rename({ sessionId: childId as SidechatForkRequest['sessionId'], title })
    if (result.ok) assignedTitles.set(childId, title)
    else host.logger?.warn(`side-chat-extras: default title rename failed (${result.error.code})`)
  } catch (error) {
    host.logger?.warn(`side-chat-extras: default title rename failed (${String(error)})`)
  }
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
    const result = await remote.fork({ sessionId: sessionId as SidechatForkRequest['sessionId'] })
    if (!result.ok) {
      throw new Error(`side chat: the fork was refused (${result.error.code})`)
    }
    const childId = result.value.sessionId
    await listed(host.sessions, childId)
    // Reveal the tab as soon as the listing allows retain, then rename. The
    // rename round trip must not sit on the perceived opening path.
    host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
    await renameDefault(host, sessionId, childId)
    return childId
  })
}

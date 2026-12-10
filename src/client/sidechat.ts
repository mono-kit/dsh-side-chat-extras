/** Side-conversation creation through the official experimental plugin. */

import {
  OFFICIAL_TAB_KIND, sidechatAddress,
  type SessionRemote, type SessionsService, type SideChatRemote, type SidechatForkRequest,
} from '../types.ts'
import { nextSideChatIndex } from './title.ts'
import { sideChatTitleForIndex } from '../title.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  readonly remote: { readonly sidechat?: SideChatRemote; readonly session?: SessionRemote }
  readonly sessions: SessionsService
  readonly sidebarRight: {
    openResourceIn(sessionId: string, address: string, options?: { readonly kind?: string }): void
  }
  readonly logger?: { warn(message: string): void }
}

/** Creation queues per source Session, so rapid clicks cannot reuse one default title. */
const queues = new Map<string, Promise<unknown>>()

/** Last default index assigned by this client, ahead of the Session list propagating the rename. */
const assignedIndexes = new Map<string, number>()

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
  const index = Math.max(nextSideChatIndex(host.sessions, sourceId), assignedIndexes.get(sourceId) ?? 0) + 1
  const title = sideChatTitleForIndex(index)
  try {
    const result = await session.rename({ sessionId: childId as SidechatForkRequest['sessionId'], title })
    if (result.ok) assignedIndexes.set(sourceId, index)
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
    await renameDefault(host, sessionId, childId)
    host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
    return childId
  })
}

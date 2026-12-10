/** Side-conversation creation through the official experimental plugin. */

import { OFFICIAL_TAB_KIND, sidechatAddress, type SessionsService, type SideChatRemote, type SidechatForkRequest } from '../types.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  readonly remote: { readonly sidechat?: SideChatRemote }
  readonly sessions: SessionsService
  readonly sidebarRight: {
    openResourceIn(sessionId: string, address: string, options?: { readonly kind?: string }): void
  }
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
 * Fork a fresh side conversation from `sessionId` through the official plugin's
 * Remote, then reveal its right-Sidebar tab. The official Host half records the
 * child on its source, applies the side-conversation fork semantics and enforces
 * its refusals (blank source, subagent source, side source); this bundle only
 * names the source and opens the result.
 * @param host - Client context carrying the Remote and Sidebar navigation.
 * @param sessionId - source Session identity.
 * @returns the new side conversation's Session identity.
 * @throws when the official plugin is not active or the fork is refused.
 */
export async function openNewSideChat(host: NewSideChatHost, sessionId: string): Promise<string> {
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
  host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
  return childId
}

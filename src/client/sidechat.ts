/** Side-conversation creation through the official experimental plugin. */

import { OFFICIAL_TAB_KIND, sidechatAddress, type SideChatRemote } from '../types.ts'

/** The context surfaces used to start one side conversation. */
export interface NewSideChatHost {
  readonly remote: { readonly sidechat?: SideChatRemote }
  readonly sidebarRight: { openResource(address: string, options?: { readonly kind?: string }): void }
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
  const { sessionId: childId } = await remote.fork({ sessionId })
  host.sidebarRight.openResource(sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND })
  return childId
}

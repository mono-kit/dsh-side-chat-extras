/**
 * Stable identities this bundle composes: its own plugin key plus the surfaces
 * of the official experimental side conversation plugin it builds on.
 *
 * These official names (`sidechat` tab kind, resource address and Remote
 * namespace) are conventions of that package rather than published protocol;
 * they live here so a version bump touches one place.
 */

import type { RemoteResult, SidechatForkRequest, SidechatForkValue } from '../types/contracts'

/** Package identity: Client bundle id and the guide card's slot key. */
export const PLUGIN_ID = '@local/dsh-side-chat-extras'

/** Tab kind of this bundle's guide holder type; the Start-page card performs its own action instead. */
export const PLUGIN_KIND = 'local-side-chat'

/** Tab kind of the official side conversation plugin (`SidechatTab` type). */
export const OFFICIAL_TAB_KIND = 'sidechat'

/** Resource-address prefix of the official plugin's side conversation tabs. */
export const OFFICIAL_ADDRESS_PREFIX = 'dsh-resource://sidechat/session/'

/**
 * Address one side conversation tab in the official plugin's resource protocol.
 * @param sessionId - child Session identity.
 * @returns the canonical `dsh-resource://` address.
 */
export function sidechatAddress(sessionId: string): string {
  return `${OFFICIAL_ADDRESS_PREFIX}${encodeURIComponent(sessionId)}`
}


export type { RemoteResult, SidechatForkRequest, SidechatForkValue } from '../types/contracts'

/** Official Client Remote namespace, typed against the generated official types. */
export interface SideChatRemote {
  fork(request: SidechatForkRequest): Promise<RemoteResult<SidechatForkValue>>
}

/** The client Session list service surface this bundle reads. */
export interface SessionsService {
  readonly list: {
    getSnapshot(): { readonly byId: Readonly<Record<string, unknown>> }
    subscribe(listener: () => void): () => void
  }
}

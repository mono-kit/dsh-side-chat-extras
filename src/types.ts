/**
 * Stable identities this bundle composes: its own plugin key plus the surfaces
 * of the official experimental side conversation plugin it builds on.
 *
 * These official names (`sidechat` tab kind, resource address and Remote
 * namespace) are conventions of that package rather than published protocol;
 * they live here so a version bump touches one place.
 */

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

/** The official plugin's `sidechat.fork` Remote request. */
export interface SideChatForkRequest {
  readonly sessionId: string
}

/** The official plugin's `sidechat.fork` Remote value. */
export interface SideChatForkValue {
  readonly sessionId: string
}

/** The official plugin's `sidechat` Remote namespace, as this bundle consumes it. */
export interface SideChatRemote {
  fork(request: SideChatForkRequest): Promise<RemoteResult<SideChatForkValue>>
}

/** One Remote call's failure branch, as far as this bundle reports it. */
export interface RemoteFailureLike {
  readonly code: string
}

/** What generated Remote methods resolve to: a result envelope, never the value alone. */
export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: RemoteFailureLike }

/** The client Session list service surface this bundle reads. */
export interface SessionsService {
  readonly list: {
    getSnapshot(): { readonly byId: Readonly<Record<string, unknown>> }
    subscribe(listener: () => void): () => void
  }
}

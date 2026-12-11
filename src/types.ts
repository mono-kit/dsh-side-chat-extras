/**
 * Stable identities this bundle composes: its own plugin key plus the surfaces
 * of the official experimental side conversation plugin it builds on.
 *
 * These official names (`sidechat` tab kind, resource address and Remote
 * namespace) are conventions of that package rather than published protocol;
 * they live here so a version bump touches one place.
 */

import type { ISessions, SessionSummary, TypertRemoteNamespaceMap } from '../types'

/** Package identity: Client bundle id and the guide card's slot key. */
export const PLUGIN_ID = '@local/dsh-side-chat-extras'

/** Tab kind of this bundle's guide holder type; the Start-page card performs its own action instead. */
export const PLUGIN_KIND = 'local-side-chat'

/** Tab kind of the loading placeholder shown while the Host creates a side chat. */
export const PENDING_TAB_KIND = 'local-side-chat-pending'

/** Tab registration id of the loading placeholder (its title and body slots use the same key). */
export const PENDING_TAB_ID = `${PLUGIN_ID}.pending`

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

/**
 * Read the child Session identity out of one side conversation tab address.
 * @param address - tab content address.
 * @returns the child Session identity, or undefined for another resource.
 */
export function sidechatSessionOf(address: string): string | undefined {
  if (!address.startsWith(OFFICIAL_ADDRESS_PREFIX)) return undefined
  const encoded = address.slice(OFFICIAL_ADDRESS_PREFIX.length)
  if (encoded === '' || /[/?#]/u.test(encoded)) return undefined
  try {
    return decodeURIComponent(encoded)
  } catch {
    return undefined
  }
}


export type {
  RemoteResult,
  SessionSummary,
  ShortcutCatalogEntry,
  ShortcutCommandId,
  ShortcutPlatform,
  SidechatForkRequest,
  SidechatForkValue,
  TypertRemoteNamespaceMap,
} from '../types'

/** Official Client Remote namespaces, derived from the generated official types. */
export type SideChatRemote = TypertRemoteNamespaceMap['sidechat']
export type SessionRemote = TypertRemoteNamespaceMap['session']

/** Official client Session service surface used by this bundle. */
export type SessionsService = Pick<ISessions, 'list'>

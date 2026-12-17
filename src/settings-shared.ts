/** Settings namespace and value shapes shared by the Host Config and browser page. */

/** Profile entry id that owns this bundle's live configuration. */
export const SETTINGS_NAMESPACE = 'monozx-sidechat-enhancements'

/** Defaults applied before the Host's Settings namespace is read. */
export const DEFAULT_SETTINGS = {
  askInSideChat: true,
  reuseActiveSideChat: true,
} as const

/** Browser-visible preference values. */
export interface SideChatPreferences {
  /** Offer Ask in side chat from a text selection. */
  readonly askInSideChat: boolean
  /** Reuse the active sidechat instead of forking a new one. */
  readonly reuseActiveSideChat: boolean
}

/** Persisted child-Session ordinals: source Session id → child Session id → ordinal. */
export type SideChatOrdinals = Record<string, Record<string, number>>

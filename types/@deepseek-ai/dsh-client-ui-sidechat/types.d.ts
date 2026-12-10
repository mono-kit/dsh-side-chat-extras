/**
 * VENDORED CONTRACT SNAPSHOT — do not hand-edit.
 *
 * Source package: @deepseek-ai/dsh-client-ui-sidechat@0.2.3-alpha.4 (npm `alpha`)
 * Source file:    lib/types/types.d.ts
 * DSH checkout:   0.2.3-alpha.4
 *
 * The official file imports the branded `SessionId` from
 * `@deepseek-ai/dsh-session/types`; this standalone bundle only passes the
 * identity across the Remote boundary, so the brand is erased to `string`.
 * Refresh with `pnpm run check:contracts`; see types/README.md.
 */

/** Structural stand-in for the official branded Session identity. */
export type SessionId = string

/** `sidechat.fork` request: the source conversation; the Host selects the cut. */
export interface SidechatForkRequest {
  readonly sessionId: SessionId
}

/** `sidechat.fork` value: the side conversation's Session identity. */
export interface SidechatForkValue {
  readonly sessionId: SessionId
}

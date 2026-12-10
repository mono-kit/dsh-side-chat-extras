/**
 * VENDORED CONTRACT SNAPSHOT — do not hand-edit.
 *
 * The official experimental side-conversation Client Remote, copied into this
 * standalone bundle so it can type against the generated contract without a
 * package.json dependency or a monorepo checkout at build time.
 *
 * Source package: @deepseek-ai/dsh-client-ui-sidechat@0.2.3-alpha.4 (npm `alpha`)
 * Source files:   lib/typert.remote-client.d.ts  (the `sidechat.fork` signature)
 *                 lib/types/types.d.ts           (the request and value)
 * DSH checkout:   0.2.3-alpha.4
 * Target policy:  the newest published DSH client package; no multi-version support.
 *
 * The official types import branded `SessionId` and the Typert `RemoteResult`;
 * those imports are vendored here as structural equivalents. The browser
 * bundle only passes the identity across the Remote boundary, so the brand is
 * erased to `string`. Refresh with `pnpm run check:contracts`; see
 * types/official/README.md.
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

/** Failure branch of a generated Remote call (from @deepseek-ai/dsh-typert-protocol). */
export interface RemoteFailure {
  readonly code: string
  readonly message?: string
  readonly details?: unknown
}

/** What every generated Remote method resolves to. */
export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: RemoteFailure }

/** The official plugin's `sidechat` Remote namespace (its generated Client face). */
export interface SideChatRemote {
  fork(request: SidechatForkRequest): Promise<RemoteResult<SidechatForkValue>>
}

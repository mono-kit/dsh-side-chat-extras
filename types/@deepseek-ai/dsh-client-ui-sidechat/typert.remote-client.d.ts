/**
 * VENDORED CONTRACT SNAPSHOT — do not hand-edit.
 *
 * Source package: @deepseek-ai/dsh-client-ui-sidechat@0.2.3-alpha.4 (npm `alpha`)
 * Source file:    lib/typert.remote-client.d.ts
 * DSH checkout:   0.2.3-alpha.4
 *
 * The generated official declaration imports `RemoteResult` from
 * `@deepseek-ai/dsh-typert-protocol`; the structural equivalent is vendored
 * here so this package needs no `@deepseek-ai` dependency. Refresh with
 * `pnpm run check:contracts`; see types/README.md.
 */
import type { SidechatForkRequest, SidechatForkValue } from './types'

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

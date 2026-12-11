/**
 * Host half of the Side chat bundle.
 *
 * The browser half creates side conversations and gives them a default title.
 * The Host half watches those default-titled side conversations and, on their
 * first user message, asks `sessionTitle` to refresh. A user-source title is
 * otherwise pinned, which would keep automatic naming from ever running.
 */

import { SIDE_CHAT_TITLE_PATTERN } from './title.ts'

/** One Host Session as far as the title refresh needs it. */
interface HostSession {
  readonly id: string
  readonly header: { readonly origin?: string }
}

/** One accepted title snapshot. */
interface HostTitle {
  readonly title: string
  readonly source: { readonly kind: string }
}

/** Host Event payload subset used by the user-message trigger. */
interface HostSessionEvent {
  readonly type: string
}

/** Host services used to unpin and regenerate side chat titles. */
interface HostContext {
  readonly sessionTitle: {
    get(session: HostSession): HostTitle | undefined
    refresh(session: HostSession): Promise<unknown>
  }
  readonly logger?: { warn(message: string): void }
  on(event: 'session/event', listener: (session: HostSession, event: HostSessionEvent) => void): () => void
  effect(callback: () => (() => void) | void, label?: string): void
}

/** Services required before the Host half runs. */
export const inject = ['sessionTitle']

/**
 * Refresh a default-titled side chat after its first user message so the normal
 * title provider can name it, then stop watching that Session.
 * @param ctx - Host context carrying the title service and event bus.
 */
export function apply(ctx: HostContext): void {
  const refreshed = new Set<string>()
  const withUserMessage = new Set<string>()
  ctx.effect(() => ctx.on('session/event', (session, event) => {
    if (session.header.origin !== 'side') return
    if (event.type === 'user/message') withUserMessage.add(session.id)
    else if (event.type !== 'session/title') return
    const title = ctx.sessionTitle.get(session)
    if (title === undefined || title.source.kind !== 'user' || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return
    // The client may rename after the tab opens, so the first user message can
    // land before the default title does. A later title event still refreshes
    // when this Session already has its own user message.
    if (event.type === 'session/title' && !withUserMessage.has(session.id)) return
    if (refreshed.has(session.id)) return
    refreshed.add(session.id)
    void ctx.sessionTitle.refresh(session).catch((error: unknown) => {
      ctx.logger?.warn(`side-chat-extras: automatic title refresh failed (${String(error)})`)
    })
  }), 'side-chat-extras: side chat auto title')
}

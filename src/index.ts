/**
 * Host half of the Side chat enhancements bundle.
 *
 * The official plugin creates side conversations and gives them an initial
 * default title. This Host half watches those titled side conversations and,
 * after their first user message, asks `sessionTitle` to refresh: a user-source
 * title is otherwise pinned, which would keep automatic naming from running.
 */

import type { Context } from '../types'
import { SIDE_CHAT_TITLE_PATTERN } from './title.ts'

/** Services required before the Host half runs. */
export const inject = ['sessionTitle']

/**
 * Refresh a default-titled side chat after its first user message so the normal
 * title provider can name it, then stop watching that Session.
 * @param ctx - Host context carrying the title service and event bus.
 */
export function apply(ctx: Context): void {
  const refreshed = new Set<string>()
  const withUserMessage = new Set<string>()
  ctx.effect(() => ctx.on('session/event', (session, event) => {
    if (session.header.origin !== 'side') return
    if (event.type === 'user/message') withUserMessage.add(session.id)
    else if (event.type !== 'session/title') return
    const title = ctx.sessionTitle.get(session)
    if (title === undefined || title.source.kind !== 'user' || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return
    // The first user message can land before the official plugin's initial
    // title does. A later title event still refreshes when the Session already
    // has its own user message.
    if (event.type === 'session/title' && !withUserMessage.has(session.id)) return
    if (refreshed.has(session.id)) return
    refreshed.add(session.id)
    void ctx.sessionTitle.refresh(session).catch((error: unknown) => {
      ctx.logger.warn(`sidechat-enhancements: automatic title refresh failed (${String(error)})`)
    })
  }), 'sidechat-enhancements: side chat auto title')
}

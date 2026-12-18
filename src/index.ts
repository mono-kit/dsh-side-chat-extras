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
import { createSideChatTitleRefresher } from './title-refresh.ts'

/** Services required before the Host half runs. */
export const inject = ['sessionTitle']

/**
 * Refresh a default-titled side chat after its first user message so the normal
 * title provider can name it, then stop watching that Session.
 * @param ctx - Host context carrying the title service and event bus.
 */
export function apply(ctx: Context): void {
  // The official Host writes the default initial title before the child is
  // published, so only the first user message needs to be observed.
  const titleRefresher = createSideChatTitleRefresher(ctx)
  ctx.effect(() => () => { titleRefresher.dispose() }, 'sidechat-enhancements: restore title providers')
  const refreshed = new WeakSet<object>()
  ctx.effect(() => ctx.on('session/event', (session, event) => {
    if (session.header.origin !== 'side' || event.type !== 'user/message' || event.data.source.kind !== 'user') return
    // The title service ignores user messages without title-eligible text. Do
    // not burn the one-shot refresh before that first textual message arrives.
    if (!event.data.content.some(block => block.type === 'text' && block.text.trim().length > 0)) return
    if (refreshed.has(session)) return
    const title = ctx.sessionTitle.get(session)
    if (title === undefined || title.source.kind !== 'user' || !SIDE_CHAT_TITLE_PATTERN.test(title.title)) return
    refreshed.add(session)
    void titleRefresher.refresh(session).catch((error: unknown) => {
      ctx.logger.warn(`sidechat-enhancements: automatic title refresh failed (${String(error)})`)
    })
  }), 'sidechat-enhancements: side chat auto title')
}

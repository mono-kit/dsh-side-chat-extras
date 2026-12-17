/**
 * Host half of the Side chat bundle.
 *
 * The browser half creates side conversations and gives them a default title.
 * The Host half watches those default-titled side conversations and, on their
 * first user message, asks `sessionTitle` to refresh. A user-source title is
 * otherwise pinned, which would keep automatic naming from ever running.
 */

import Schema from '@deepseek-ai/schemastery'
import type { Context, Volatile } from '../types'
import { SIDE_CHAT_TITLE_PATTERN } from './title.ts'

/** Ordinal ledger persisted per source Session in this plugin's profile config. */
export type SideChatOrdinals = Record<string, Record<string, number>>

/** Live preferences and the internal ordinal ledger stored by the settings page. */
export interface Config {
  /** Offer Ask in side chat in the text selection surface. */
  readonly askInSideChat: Volatile<boolean>
  /** Reuse the active sidechat instead of forking when asking. */
  readonly reuseActiveSideChat: Volatile<boolean>
  /** Child Session ordinal ledger, keyed by source Session then child Session. */
  readonly ordinals: Volatile<SideChatOrdinals>
}

/** Profile configuration form; every field is live so Settings writes need no restart. */
export const Config = Schema.object({
  askInSideChat: Schema.boolean().default(true).volatile(),
  reuseActiveSideChat: Schema.boolean().default(true).volatile(),
  ordinals: Schema.dict(Schema.dict(Schema.number().min(1))).default({}).volatile(),
})

/** Services required before the Host half runs. */
export const inject = ['sessionTitle']

/**
 * Refresh a default-titled side chat after its first user message so the normal
 * title provider can name it, then stop watching that Session.
 * @param ctx - Host context carrying the title service and event bus.
 */
export function apply(ctx: Context, _config?: Config): void {
  // This bundle ships its own settings page; suppress the generic form that
  // would otherwise include the internal ordinal ledger.
  const settings = ctx.get('settings')
  if (settings !== undefined) {
    ctx.effect(() => settings.configure({ auto: false }), 'sidechat-enhancements: custom settings page')
  }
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
      ctx.logger.warn(`sidechat-enhancements: automatic title refresh failed (${String(error)})`)
    })
  }), 'sidechat-enhancements: side chat auto title')
}

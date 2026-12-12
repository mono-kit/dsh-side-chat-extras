/** Browser plugin: adds a Side chat card to the right Sidebar Start page. */

import type { ClientContext, Disposer } from './context.ts'
import { NS, dictionaries } from './locales.ts'
import { mountSideChatExtras } from './mount.ts'
import { sideChatSettings } from './settings.ts'

/** Services required before this bundle's UI can mount. */
export const inject = ['remote', 'slots', 'locale', 'sessions', 'shortcuts', 'sidebarRight', 'sidebarRightTabs', 'uiConversation', 'conversation', 'remote.settings']

/**
 * Register the bundle's copy, then mount its UI once the official side
 * conversation plugin provides `remote.sidechat`. A profile without that
 * plugin keeps this bundle loaded but inert.
 * @param ctx - Client root.
 * @returns the disposer for every registration.
 */
export async function apply(ctx: ClientContext): Promise<Disposer> {
  for (const [locale, dictionary] of Object.entries(dictionaries)) {
    ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`)
  }
  sideChatSettings.attach((ctx.remote as { settings?: unknown }).settings)
  await sideChatSettings.load()
  const ui = ctx.inject(['remote.sidechat', 'remote.session'], mountSideChatExtras)
  try {
    await ui
  } catch (error) {
    await ui.dispose()
    throw error
  }
  return async () => { await ui.dispose() }
}

/** Browser plugin: adds a Side chat card to the right Sidebar Start page. */

import type { ClientContext, Disposer } from './context.ts';
import { NS, dictionaries } from './locales.ts';
import { mountSideChatOfficialFeatures, mountSideChatShell } from './mount.ts';
import { officialSideChat } from './official.ts';
import { sideChatSettings } from './settings.ts';

/** Services required before this bundle's UI can mount. */
export const inject = [
  'remote',
  'slots',
  'locale',
  'sessions',
  'shortcuts',
  'sidebarRight',
  'sidebarRightTabs',
  'uiConversation',
  'conversation',
  'remote.settings',
];

/**
 * Register the bundle's copy, then mount its UI once the official side
 * conversation plugin provides `remote.sidechat`. A profile without that
 * plugin keeps this bundle loaded but inert.
 * @param ctx - Client root.
 * @returns the disposer for every registration.
 */
export async function apply(ctx: ClientContext): Promise<Disposer> {
  for (const [locale, dictionary] of Object.entries(dictionaries)) {
    ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`);
  }
  sideChatSettings.attach(ctx.remote.settings);
  await sideChatSettings.load();
  // The shell card/settings/toast must exist before (and without) the official
  // plugin so a missing plugin can offer its explicit install action.
  mountSideChatShell(ctx);
  const missingTimer = setTimeout(() => { officialSideChat.markMissing(); }, 1500);
  const official = ctx.inject(['remote.sidechat', 'remote.session'], (scope) => {
    clearTimeout(missingTimer);
    officialSideChat.markAvailable();
    mountSideChatOfficialFeatures(scope);
  });
  void Promise.resolve(official).catch((error: unknown) => {
    ctx.logger?.warn(`side-chat: official feature mount failed (${String(error)})`);
  });
  return async () => {
    clearTimeout(missingTimer);
    await official.dispose();
  };
}

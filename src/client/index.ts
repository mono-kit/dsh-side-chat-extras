/** Browser plugin: adds a Side chat card to the right Sidebar Start page. */

import type { ClientContext, Disposer } from './context.ts';
import { NS, dictionaries } from './locales.ts';
import { mountSideChatOfficialFeatures, mountSideChatShell } from './mount.ts';
import { officialSideChat } from './official/state.ts';
import { installOfficialSideChat } from './official/install.ts';
import { sideChatNotices } from './feedback/notices.ts';
import { sideChatSettings } from './settings/store.ts';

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

/** Session marker so the proactive install banner appears at most once. */
const INSTALL_PROMPT_KEY = 'sidechat-enhancements:official-install-prompt';

/**
 * Show a one-time top banner with the install action while the official plugin
 * is missing. The Start page card remains the discoverable entry.
 * @param ctx - Client root carrying the plugin-manager Remote.
 * @param t - bundle translator.
 * @returns nothing.
 */
function showInstallPrompt(ctx: ClientContext, t: (key: string) => string): void {
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(INSTALL_PROMPT_KEY) === '1') return;
    sessionStorage?.setItem(INSTALL_PROMPT_KEY, '1');
  } catch {
    // Storage can be unavailable in a locked-down webview; show the banner anyway.
  }
  sideChatNotices.show(t('installHint'), {
    label: t('installAction'),
    onClick: () => { void installOfficialSideChat(ctx, t); },
  });
}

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
  const t = ctx.locale.bind(NS);
  // The shell card/settings/toast must exist before (and without) the official
  // plugin so a missing plugin can offer its explicit install action.
  mountSideChatShell(ctx);
  const read = ctx.get.bind(ctx) as (name: string) => unknown;
  let disposed = false;
  const syncAvailability = (): void => {
    if (disposed) return;
    if (read('remote.sidechat') !== undefined) {
      if (officialSideChat.getSnapshot().status !== 'available') officialSideChat.markAvailable();
      return;
    }
    if (officialSideChat.getSnapshot().status === 'available') officialSideChat.markMissing();
  };
  const syncAvailabilitySoon = (): void => {
    syncAvailability();
    // A bundle change can precede the new namespace's activation by a beat.
    setTimeout(syncAvailability, 250);
    setTimeout(syncAvailability, 1500);
  };
  // The sanctioned cross-plugin signal: the same forwarded Host event the
  // Plugin Manager UI refreshes from. A remote event is not guaranteed in a
  // profile without the plugin-manager client, so a slow poll stays as a
  // fallback for that composition.
  ctx.effect(() => {
    try {
      return ctx.remote.$on('plugin-manager/changed', syncAvailabilitySoon);
    } catch (error) {
      ctx.logger?.warn(`side-chat: plugin-manager event subscription failed (${String(error)})`);
      return () => {};
    }
  }, 'side-chat: plugin manager availability events');
  const missingTimer = setTimeout(() => {
    officialSideChat.markMissing();
    if (read('remote.sidechat') === undefined) showInstallPrompt(ctx, t);
  }, 1500);
  const availabilityPoll = setInterval(syncAvailability, 5000);
  const official = ctx.inject(['remote.sidechat', 'remote.session'], (scope) => {
    clearTimeout(missingTimer);
    officialSideChat.markAvailable();
    mountSideChatOfficialFeatures(scope);
  });
  void Promise.resolve(official).catch((error: unknown) => {
    ctx.logger?.warn(`side-chat: official feature mount failed (${String(error)})`);
  });
  return async () => {
    disposed = true;
    clearTimeout(missingTimer);
    clearInterval(availabilityPoll);
    await official.dispose();
  };
}

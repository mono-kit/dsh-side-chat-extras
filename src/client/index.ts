/** Browser plugin: adds a Side chat card to the right Sidebar Start page. */

import type { ClientContext, Disposer } from './context.ts';
import { NS, dictionaries } from './locales.ts';
import { mountSideChatOfficialFeatures, mountSideChatShell } from './mount.ts';
import { officialSideChat } from './official.ts';
import { installOfficialSideChat } from './install-official.ts';
import { sideChatNotices } from './notices.ts';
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

/** Session marker so the proactive install banner appears at most once. */
const INSTALL_PROMPT_KEY = 'side-chat-extras:official-install-prompt';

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
  const missingTimer = setTimeout(() => {
    officialSideChat.markMissing();
    if (read('remote.sidechat') === undefined) showInstallPrompt(ctx, t);
  }, 1500);
  // Plugin Manager installs/uninstalls cannot notify every client bundle, so
  // poll the namespace existence to flip the card between entry and install.
  const availabilityPoll = setInterval(() => {
    if (read('remote.sidechat') !== undefined) {
      if (officialSideChat.getSnapshot().status !== 'available') officialSideChat.markAvailable();
      return;
    }
    if (officialSideChat.getSnapshot().status === 'available') officialSideChat.markMissing();
  }, 1000);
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
    clearInterval(availabilityPoll);
    await official.dispose();
  };
}

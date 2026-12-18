/** Browser plugin: automatic side-chat titles and official-plugin status. */

import type { ClientContext, Disposer } from './context.ts';
import { NS, dictionaries } from './locales.ts';
import { mountSideChatEnhancements } from './mount.ts';
import { officialSideChat } from './official/state.ts';
import { installOfficialSideChat } from './official/install.ts';
import { sideChatNotices } from './feedback/notices.ts';

/** Services required before this bundle's UI can mount. */
export const inject = [
  'remote',
  'slots',
  'locale',
  'sidebarRight',
];

/** Session marker so the proactive install banner appears at most once. */
const INSTALL_PROMPT_KEY = 'sidechat-enhancements:official-install-prompt';

/**
 * Show a one-time top banner with the install action while the official plugin
 * is missing. The Plugins-page status panel remains the persistent install entry.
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
 * Register the bundle's copy and shell UI, and track whether the official
 * `remote.sidechat` service is present.
 * @param ctx - Client root.
 * @returns the disposer for every registration and timer.
 */
export async function apply(ctx: ClientContext): Promise<Disposer> {
  for (const [locale, dictionary] of Object.entries(dictionaries)) {
    ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`);
  }
  const t = ctx.locale.bind(NS);
  mountSideChatEnhancements(ctx);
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
  syncAvailability();
  // The same forwarded Host event the official plugin manager refreshes from,
  // plus a reconnect refresh for changes missed while disconnected.
  ctx.effect(() => {
    const offChanged = ctx.remote.$on('plugin-manager/changed', syncAvailabilitySoon);
    const offReset = ctx.on('connection/reset', syncAvailabilitySoon);
    return () => { offChanged(); offReset(); };
  }, 'side-chat: plugin manager availability events');
  const missingTimer = setTimeout(() => {
    syncAvailability();
    if (read('remote.sidechat') === undefined) {
      officialSideChat.markMissing();
      showInstallPrompt(ctx, t);
    }
  }, 1500);
  return () => {
    disposed = true;
    clearTimeout(missingTimer);
  };
}

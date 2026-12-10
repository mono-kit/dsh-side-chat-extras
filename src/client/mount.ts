/**
 * Client contributions: declare the guide card's holder tab type, register the
 * card in the right Sidebar Start page, and contribute the keyboard command.
 */

import { PLUGIN_ID, PLUGIN_KIND } from '../types.ts';
import type { ClientContext } from './context.ts';
import { SideChatGuide } from './guide.tsx';
import { SideChatIcon } from './icon.tsx';
import { NS } from './locales.ts';
import { openNewSideChat } from './sidechat.ts';
import { SIDE_CHAT_SHORTCUT_ID, shortcutKeysForPlatform } from './shortcut.ts';

/** Ascending Start-page position: after Workspace files (10) and New terminal (20). */
const GUIDE_ORDER = 30;

/**
 * Open one side conversation for a mounted Session and report local failures.
 * @param ctx - Client context with the Remote, sessions and Sidebar services.
 * @param sessionId - source Session identity.
 * @param t - bundle translator for the warning text.
 * @returns nothing; creation settles in the background.
 */
function startSideChat(ctx: ClientContext, sessionId: string, t: (key: string) => string): void {
  void openNewSideChat(ctx, sessionId).catch((error: unknown) => {
    ctx.logger?.warn(`side-chat: ${t('openFailed')} (${String(error)})`);
  });
}

/**
 * Register the holder tab type that declares the Start-page card, the card
 * itself, and the Command+; keyboard command.
 * @param ctx - Client scope that owns the official plugin's `sidechat` Remote.
 */
export function mountSideChatExtras(ctx: ClientContext): void {
  const t = ctx.locale.bind(NS);

  ctx.effect(
    () =>
      ctx.sidebarRightTabs.register({
        id: PLUGIN_ID,
        kind: PLUGIN_KIND,
        title: () => t('title'),
        guide: [
          {
            id: 'new',
            order: GUIDE_ORDER,
            title: () => t('title'),
            description: () => t('description'),
            icon: SideChatIcon,
          },
        ],
      }),
    'side-chat: Start-page guide declaration',
  );

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.tab.guide.entry', () =>
        ctx.slots.register(
          {
            name: 'sidebar.right.tab.guide.entry',
            key: PLUGIN_ID,
            inject: (sessionId: string) => ({
              open: () => { startSideChat(ctx, sessionId, t); },
              shortcutKeys: shortcutKeysForPlatform(ctx.shortcuts.platform),
            }),
          },
          SideChatGuide,
        ),
      ),
    'side-chat: Start-page card',
  );

  ctx.effect(() => {
    try {
      const disposeFixed = ctx.shortcuts.registerFixed({
        id: SIDE_CHAT_SHORTCUT_ID,
        label: () => t('shortcutNew'),
        keys: shortcutKeysForPlatform(ctx.shortcuts.platform),
        bindings: [{ code: 'Semicolon', modifiers: ['primary'] }],
        group: 'application',
      });
      const disposeInput = ctx.shortcuts.observeFixedInput((input) => {
        if (input.type !== 'keydown') return;
        const gesture = input.gesture;
        if (gesture.code !== 'Semicolon' || gesture.repeat || gesture.composing || gesture.defaultPrevented) return;
        const primary = ctx.shortcuts.platform === 'macos' ? gesture.meta : gesture.control;
        if (!primary || gesture.alt || gesture.shift) return;
        if (input.context.modal !== null) return;
        if (input.context.region !== 'page' && input.context.region !== 'editable') return;
        const source = ctx.sidebarRight.mounted.getSnapshot();
        if (source === undefined) return;
        const row = ctx.sessions.list.getSnapshot().byId[source];
        // A blank Session has no started turn to fork from; the Host would refuse it.
        if (row === undefined || row.blank || row.origin === 'subagent' || row.origin === 'side') return;
        input.consume();
        startSideChat(ctx, source, t);
      });
      return () => { disposeInput(); disposeFixed(); };
    } catch (error) {
      ctx.logger?.warn(`side-chat: shortcut registration failed (${String(error)})`);
      return () => {};
    }
  }, 'side-chat: Command+; fixed shortcut');
}

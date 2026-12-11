/**
 * Client contributions: declare the guide card's holder tab type, register the
 * card in the right Sidebar Start page, and contribute the keyboard command.
 */

import { PENDING_TAB_ID, PENDING_TAB_KIND, PLUGIN_ID, PLUGIN_KIND } from '../types.ts';
import type { ClientContext } from './context.ts';
import { SideChatGuide } from './guide.tsx';
import { SideChatIcon } from './icon.tsx';
import { NS } from './locales.ts';
import { SideChatPendingBody, SideChatPendingTitle } from './pending.tsx';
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
      ctx.sidebarRightTabs.register({
        id: PENDING_TAB_ID,
        kind: PENDING_TAB_KIND,
        title: () => t('pendingTitle'),
      }),
    'side-chat: pending tab type',
  );

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab',
        key: PENDING_TAB_ID,
        inject: () => ({ label: t('pendingBody') }),
      }, SideChatPendingBody)),
    'side-chat: pending tab body',
  );

  ctx.effect(
    () =>
      ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
        name: 'sidebar.right.pane.tab.title',
        key: PENDING_TAB_ID,
        inject: () => ({ label: t('pendingTitle') }),
      }, SideChatPendingTitle)),
    'side-chat: pending tab title',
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
        // A sequence reset carries no key; only a key press can start a side chat.
        if (input.type !== 'keydown') return;
        const gesture = input.gesture;
        // Physical semicolon only. Ignore key repeat, IME composition, and keys already claimed.
        if (gesture.code !== 'Semicolon' || gesture.repeat || gesture.composing || gesture.defaultPrevented) return;
        // primary is Command on macOS and Control elsewhere; Alt or Shift is a different chord.
        const primary = ctx.shortcuts.platform === 'macos' ? gesture.meta : gesture.control;
        if (!primary || gesture.alt || gesture.shift) return;
        // Leave the key to an open modal, and to the terminal, which owns its own input.
        if (input.context.modal !== null) return;
        if (input.context.region !== 'page' && input.context.region !== 'editable') return;
        // This handler runs on the Client root, so it has no slot sessionId. sidebarRight.mounted
        // is the main Session on screen: the selected one while the Conversation fills the main
        // column, and undefined when none is selected or a global panel fills that column.
        const source = ctx.sidebarRight.mounted.getSnapshot();
        if (source === undefined) return;
        const row = ctx.sessions.list.getSnapshot().byId[source];
        // A blank Session has no started turn to fork from, and a subagent or side
        // conversation cannot be a source; the Host would refuse all of these.
        if (row === undefined || row.blank || row.origin === 'subagent' || row.origin === 'side') return;
        // Claim the chord, then fork. consume() keeps it from reaching another command.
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

/** Client contributions that are specific to this companion bundle. */

import { PLUGIN_ID } from '../types.ts';
import type { ClientContext } from './context.ts';
import { OfficialSideChatPanel } from './official/Panel.tsx';
import { SideChatToast } from './feedback/Toast.tsx';
import { NS } from './locales.ts';
import { SideChatAddTabMenu } from './sidechat/add-tab-menu.tsx';
import './sidechat/tabs.module.css';

/** Stable overlay id for the install and official-plugin feedback toast. */
const TOAST_ID = 'monozx-sidechat-enhancements.toast';

/**
 * Register the official-plugin status panel and its feedback toast. Both must
 * exist before (and without) the official side-chat plugin so a missing plugin
 * can offer its explicit install action.
 * @param ctx - Client root carrying slots, locale and the Sidebar.
 */
export function mountSideChatEnhancements(ctx: ClientContext): void {
  const t = ctx.locale.bind(NS);

  ctx.effect(() => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
    name: 'plugins.bundle.config',
    key: PLUGIN_ID,
    inject: () => ({ ctx, t }),
  }, OfficialSideChatPanel)), 'side-chat: official plugin status panel');

  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: TOAST_ID,
  }, SideChatToast)), 'side-chat: feedback toast');

  ctx.effect(() => ctx.slots.inject('sidebar.right.tab.add.actions', () => ctx.slots.register({
    name: 'sidebar.right.tab.add.actions',
    id: 'sidechat.closed-history',
    order: 10,
    inject: () => ({ ctx }),
  }, SideChatAddTabMenu)), 'side-chat: closed sidechat menu rows');
}

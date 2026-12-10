/**
 * Client contributions: declare the guide card's holder tab type and register
 * the card in the right Sidebar Start page.
 */

import { PLUGIN_ID, PLUGIN_KIND } from '../types.ts';
import type { ClientContext } from './context.ts';
import { SideChatGuide, type SideChatGuideInjected } from './guide.tsx';
import { SideChatIcon } from './icon.tsx';
import { NS } from './locales.ts';
import { openNewSideChat } from './sidechat.ts';

/** Ascending Start-page position: after Workspace files (10) and New terminal (20). */
const GUIDE_ORDER = 30;

/**
 * Register the holder tab type that declares the Start-page card, then the card
 * itself. The card runs its own action instead of opening the holder type.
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
            locale: NS,
            inject: (sessionId: string): SideChatGuideInjected => ({
              open: () => {
                void openNewSideChat(ctx, sessionId).catch((error: unknown) => {
                  ctx.logger?.warn(`side-chat: ${t('openFailed')} (${String(error)})`);
                });
              },
            }),
          },
          SideChatGuide,
        ),
      ),
    'side-chat: Start-page card',
  );
}

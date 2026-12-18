/** Closed side-conversation rows for the right-sidebar add-tab menu. */
import { useSyncExternalStore, type ReactElement } from 'react';
import { IconQueueOutlineRegular, MenuItemButton, StateDot } from '@deepseek-ai/dsh-client-ui-primitives/client';
import type { PropsRuntime } from '../../../types';
import type { ClientContext } from '../context.ts';
import css from './add-tab-menu.module.css';

/** Address prefix used by the official sidechat resource provider. */
const SIDECHAT_ADDRESS = 'dsh-resource://sidechat/session/';

/** Interactions the sidebar rows and tab titles surface as a warning dot. */
const WAITING_KINDS: ReadonlySet<string> = new Set(['approval', 'plan-review', 'question']);

/** Root context exposed to this slot entry for opening a retained sidechat tab. */
export interface SideChatAddMenuInjected {
  readonly ctx: ClientContext;
}

/** Props of the add-tab menu rows rendered for one docked pane. */
export type SideChatAddMenuProps =
  PropsRuntime<'sidebar.right.tab.add.actions'> & SideChatAddMenuInjected;

/**
 * Canonical resource address for one side-conversation child.
 * @param childId - sidechat Session identity.
 * @returns its `dsh-resource://` address.
 */
function sideChatAddress(childId: string): string {
  return `${SIDECHAT_ADDRESS}${encodeURIComponent(childId)}`;
}

/**
 * Resolve the leading icon state used by a sidechat tab title, for a menu row.
 * @param status - the Session's live status, when loaded.
 * @param running - the Session list's running flag, as a fallback.
 * @returns warning for a pending interaction, ongoing while running, else idle.
 */
export function sideChatIconState(status: { readonly pendingInteraction?: { readonly kind: string }; readonly running?: boolean } | undefined, running: boolean): 'warning' | 'ongoing' | 'idle' {
  if (status?.pendingInteraction !== undefined && WAITING_KINDS.has(status.pendingInteraction.kind)) return 'warning';
  return (status?.running ?? running) ? 'ongoing' : 'idle';
}

/**
 * List closed, unarchived side conversations of the current main conversation.
 * Rows reuse the shared menu-row component; the pinned Start-page footer stays
 * in the menu rendered by the sidebar-right owner.
 * @param props - session identity, owner callbacks and the root context.
 * @returns menu rows, or nothing when every side conversation is open or archived.
 */
export function SideChatAddTabMenu({
  ctx, sessionId, dismiss, useSessions, useWorkspaces, useSessionStatus,
}: SideChatAddMenuProps): ReactElement | null {
  const sessions = useSessions(list => list);
  const archivedSessionIds = useWorkspaces(state => state.archivedSessionIds);
  const statuses = useSessionStatus(snapshot => snapshot);
  const sidebar = ctx.sidebarRight;
  const openTabs = useSyncExternalStore(sidebar.openTabs.subscribe, sidebar.openTabs.getSnapshot);
  const ids = sessions.projectionsBySession[sessionId]?.values.sideConversations ?? [];
  const openContents = new Set(
    openTabs.filter(tab => tab.sessionId === sessionId && tab.kind === 'sidechat').map(tab => tab.contentId),
  );
  const closed = ids
    .filter(id => !archivedSessionIds.includes(id) && !openContents.has(sideChatAddress(id)))
    .flatMap((id) => {
      const summary = sessions.byId[id];
      return summary === undefined
        ? []
        : [{ id, title: summary.displayTitle, updatedAt: summary.updatedAt, running: summary.running }];
    })
    .sort((left, right) => right.updatedAt - left.updatedAt);
  if (closed.length === 0) return null;
  return (
    <>
      {closed.map((entry) => {
        const state = sideChatIconState(statuses.get(entry.id), entry.running);
        return (
          <MenuItemButton
            key={entry.id}
            icon={(
              <span style={{ display: 'inline-flex', flexShrink: 0, alignItems: 'center', justifyContent: 'center', width: 16, height: 16 }} aria-hidden="true">
                {state === 'idle' ? <IconQueueOutlineRegular size={16} /> : <StateDot state={state} />}
              </span>
            )}
            onSelect={() => {
              dismiss();
              ctx.sidebarRight.openResourceIn(sessionId, sideChatAddress(entry.id), { kind: 'sidechat' });
            }}
          >
            <span className={css.label} title={entry.title}>{entry.title}</span>
          </MenuItemButton>
        );
      })}
    </>
  );
}

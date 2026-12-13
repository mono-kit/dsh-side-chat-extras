/**
 * Client contributions: declare the guide card's holder tab type, register the
 * card in the right Sidebar Start page, and contribute the keyboard command.
 */

import { SETTINGS_NAMESPACE } from '../settings-shared.ts';
import { OFFICIAL_TAB_KIND, PLUGIN_ID, PLUGIN_KIND, PLUGIN_ROW_ID, sidechatSessionOf } from '../types.ts';
import type { ClientContext } from './context.ts';
import { AskSideChatAction } from './ask.tsx';
import { installOfficialSideChat } from './install-official.ts';
import { SideChatSettingsPage, type SideChatSettingsCopy } from './SideChatSettingsPage.tsx';
import { SideChatPluginConfig } from './SideChatPluginConfig.tsx';
import { SideChatToast } from './SideChatToast.tsx';
import { sideChatNotices } from './notices.ts';
import { sideChatFailureText } from './failures.ts';
import { sideChatSettings } from './settings.ts';
import { SideChatGuide } from './guide.tsx';
import { SideChatIcon } from './icon.tsx';
import { NS } from './locales.ts';
import { openNewSideChat, type NewSideChatHost } from './sidechat.ts';
import { SIDE_CHAT_SHORTCUT_ID, shortcutKeysForPlatform } from './shortcut.ts';

/** Ascending Start-page position: after Workspace files (10) and New terminal (20). */
const GUIDE_ORDER = 30;

/** Build the creation host from the root Client context without inject-bound property reads. */
function creationHost(ctx: ClientContext): NewSideChatHost {
  return {
    getService: ctx.get.bind(ctx),
    sessions: ctx.sessions,
    sidebarRight: ctx.sidebarRight,
    logger: ctx.logger,
  };
}

/**
 * Open one side conversation for a mounted Session and report local failures.
 * @param ctx - Client context with the Remote, sessions and Sidebar services.
 * @param sessionId - source Session identity.
 * @param t - bundle translator for the warning text.
 * @returns nothing; creation settles in the background.
 */
function startSideChat(ctx: ClientContext, sessionId: string, t: (key: string) => string): void {
  void openNewSideChat(creationHost(ctx), sessionId).catch((error: unknown) => {
    ctx.logger?.warn(`side-chat: ${t('openFailed')} (${String(error)})`);
    sideChatNotices.show(sideChatFailureText(error, t));
  });
}

/**
 * Wait until the newly opened sidechat tab retains its child Session, which is
 * what makes the public conversation input facade addressable.
 * @param ctx - Client context owning the Session list and input registry.
 * @param childId - forked child Session identity.
 * @returns the retained binding.
 * @throws when the tab never retains the child within the wait window.
 */
async function awaitChildBinding(ctx: ClientContext, childId: string): Promise<unknown> {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const binding = ctx.sessions.binding(childId as never)
    if (binding !== undefined) return binding
    await new Promise(resolve => setTimeout(resolve, 25))
  }
  throw new Error('side chat: the child Session was not retained in time')
}

/**
 * Fork a side chat and place the selected text in its composer as a quote.
 * @param ctx - Client context with the Remote, Session list and input registry.
 * @param sourceId - source conversation identity.
 * @param text - selected text.
 * @returns completion after the quote insertion attempt.
 */
/**
 * Read the active side chat's child Session, when the active tab is one.
 * @param ctx - Client context owning the right Sidebar.
 * @returns the active side chat's child Session identity, if any.
 */
function activeSideChatId(ctx: ClientContext): string | undefined {
  const active = ctx.sidebarRight.active()
  if (active === undefined || active.kind !== OFFICIAL_TAB_KIND) return undefined
  return sidechatSessionOf(active.contentId)
}

/**
 * Put the selected text into one side chat's composer, waiting for its binding
 * and draft machine to settle.
 * @param ctx - Client context owning the Session list and input registry.
 * @param childId - target side chat Session identity.
 * @param text - selected text.
 * @returns whether the quote was inserted.
 */
async function insertSideChatQuote(ctx: ClientContext, childId: string, text: string): Promise<boolean> {
  try {
    const binding = await awaitChildBinding(ctx, childId) as { readonly ctx: Parameters<typeof ctx.conversation.input.for>[0] }
    // The tab retains the Session before its composer settles; retry until the
    // draft machine accepts the quote instead of dropping the first attempt.
    for (let attempt = 0; attempt < 120; attempt += 1) {
      try {
        const input = ctx.conversation.input.for(binding.ctx)
        if (input.state.getSnapshot().phase === 'plain' && input.insertQuote(text)) return true
      } catch {
        // A binding generation change is retried like an unsettled composer.
      }
      await new Promise(resolve => setTimeout(resolve, 25))
    }
  } catch (error) {
    ctx.logger?.warn(`side-chat: ${String(error)}`)
  }
  return false
}

/**
 * Ask from a selection: reuse the active side chat when there is one, otherwise
 * fork a fresh side chat and quote into it.
 * @param ctx - Client context with the Remote, Session list and input registry.
 * @param sourceId - source conversation identity.
 * @param text - selected text.
 * @returns completion after the insertion attempt.
 */
async function askSideChat(ctx: ClientContext, sourceId: string, text: string): Promise<void> {
  const preferences = sideChatSettings.getSnapshot().values
  if (!preferences.askInSideChat) return
  try {
    const active = preferences.reuseActiveSideChat ? activeSideChatId(ctx) : undefined
    const childId = active ?? await openNewSideChat(creationHost(ctx), sourceId)
    if (!await insertSideChatQuote(ctx, childId, text)) {
      ctx.logger?.warn('side-chat: could not insert the quote into the side chat')
      sideChatNotices.show(ctx.locale.bind(NS)('askFailed'))
    }
  } catch (error) {
    ctx.logger?.warn(`side-chat: ${String(error)}`)
    sideChatNotices.show(sideChatFailureText(error, ctx.locale.bind(NS)))
  }
}

/**
 * Build the localized copy shared by the General Interaction row and the
 * Plugins-page row configuration.
 * @param t - bundle translator.
 * @returns copy for both settings surfaces.
 */
function settingsCopy(t: (key: string) => string): SideChatSettingsCopy {
  return {
    askEnabled: t('askEnabled'),
    askHint: t('askHint'),
    reuseActive: t('reuseActive'),
    reuseHint: t('reuseActiveHint'),
    unavailable: t('settingsUnavailable'),
    saveFailed: t('saveFailed'),
    resetOrdinals: t('resetOrdinals'),
  };
}

/**
 * Register the shell contributions that must render even when the official
 * side-chat plugin is absent: the Start-page card, settings item and toast.
 * @param ctx - Client root with the Sidebar, slots, locale and settings Remote.
 */
export function mountSideChatShell(ctx: ClientContext): void {
  const t = ctx.locale.bind(NS);

  ctx.effect(() => ctx.slots.inject('settings.general.group.interaction.item', () => ctx.slots.register({
    name: 'settings.general.group.interaction.item',
    id: SETTINGS_NAMESPACE,
    order: 100,
    label: () => t('settingsTitle'),
    inject: () => ({
      store: sideChatSettings,
      copy: settingsCopy(t),
    }),
  }, SideChatSettingsPage)), 'side-chat: General interaction settings');

  ctx.effect(() => ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
    name: 'plugins.row.config',
    key: `${PLUGIN_ID}#${PLUGIN_ROW_ID}`,
    inject: () => ({
      store: sideChatSettings,
      copy: { ...settingsCopy(t), summary: t('settingsSummary') },
    }),
  }, SideChatPluginConfig)), 'side-chat: Plugins row configuration');

  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: `${SETTINGS_NAMESPACE}.toast`,
  }, SideChatToast)), 'side-chat: failure toast');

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
              open: () => {
                const read = ctx.get.bind(ctx) as (name: string) => unknown;
                const hasOfficial = read('remote.sidechat') !== undefined;
                if (hasOfficial) startSideChat(ctx, sessionId, t);
                else void installOfficialSideChat(ctx, t);
              },
              shortcutKeys: shortcutKeysForPlatform(ctx.shortcuts.platform),
              canStart: (() => {
                const row = ctx.sessions.list.getSnapshot().byId[sessionId];
                return row !== undefined && !row.blank && row.origin !== 'subagent' && row.origin !== 'side';
              })(),
              installCopy: {
                hint: t('installHint'),
                action: t('installAction'),
                installing: t('installInstalling'),
                activating: t('installActivating'),
                failed: t('installFailed'),
              },
            }),
          },
          SideChatGuide,
        ),
      ),
    'side-chat: Start-page card',
  );
}

/**
 * Register the official-plugin-dependent contributions: Ask sidechat and the
 * fixed shortcut. Called only once `remote.sidechat` and `remote.session` exist.
 * @param ctx - Client scope that owns the official plugin's Remote.
 */
export function mountSideChatOfficialFeatures(ctx: ClientContext): void {
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.uiConversation.interactions.register({
    id: 'sidechat.ask',
    onInteraction(request) {
      if (request.trigger !== 'selection' || request.readText() === null) return;
      if (!sideChatSettings.getSnapshot().values.askInSideChat) return;
      const binding = ctx.sessions.binding(request.sessionId);
      if (binding === undefined) return;
      const session = binding.session.getSnapshot();
      if (session.removed || session.blank) return;
      if (session.subagent !== null && session.subagent.address.mode !== 'continuable') return;
      const row = ctx.sessions.list.getSnapshot().byId[request.sessionId];
      if (row === undefined || row.blank || row.origin === 'subagent' || row.origin === 'side') return;
      request.open();
    },
  }), 'side-chat: Ask sidechat interaction');

  for (const [key, priority] of [['quote', -1], ['sidechat.ask', 0]] as const) {
    ctx.effect(
      () =>
        ctx.slots.inject('conversation.chat.text-interaction', () => ctx.slots.register({
          name: 'conversation.chat.text-interaction',
          key,
          priority,
          inject: (sessionId: string) => {
            const row = ctx.sessions.list.getSnapshot().byId[sessionId];
            return {
              quoteLabel: t('quoteText'),
              askLabel: t('askSideChat'),
              canAsk: row !== undefined && !row.blank && row.origin !== 'subagent' && row.origin !== 'side',
              settings: sideChatSettings,
              ask: (text: string) => askSideChat(ctx, sessionId, text),
            };
          },
        }, AskSideChatAction)),
      `side-chat: text interaction (${key})`,
    );
  }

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

/**
 * Register every shell and official contribution in one call. Kept as the
 * test/mount convenience entry; production applies the two halves separately.
 * @param ctx - Client scope owning the official Remote.
 */
export function mountSideChatExtras(ctx: ClientContext): void {
  mountSideChatShell(ctx);
  mountSideChatOfficialFeatures(ctx);
}

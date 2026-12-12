window.__ModuleLoader__.load({
	id: "@mono-kit/dsh-side-chat-extras",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** Localized Start-page card copy for the side chat bundle. */
		/** Client locale namespace of this bundle. */
		const NS = "sideChatExtras";
		/** Chinese copy. */
		const zh = {
			title: "侧边聊天",
			description: "新开一个侧边对话，在右侧栏继续",
			openFailed: "无法创建侧边对话，请稍后再试",
			shortcutNew: "新建侧边聊天",
			askSideChat: "在侧聊中提问",
			quoteText: "引用文本"
		};
		/** English copy; every other built-in locale falls back to it for now. */
		const en = {
			title: "Side chat",
			description: "Start a new side conversation in the right sidebar",
			openFailed: "Could not start a side conversation. Try again later.",
			shortcutNew: "New side chat",
			askSideChat: "Ask in side chat",
			quoteText: "Quote text"
		};
		/** Dictionaries registered for every built-in locale, English-filled where untranslated. */
		const dictionaries = {
			zh,
			en,
			ja: en,
			es: en,
			fr: en,
			de: en,
			ru: en,
			pt: en
		};
		//#endregion
		//#region src/types.ts
		/** Package identity: Client bundle id and the guide card's slot key. */
		const PLUGIN_ID = "@mono-kit/dsh-side-chat-extras";
		/** Tab kind of this bundle's guide holder type; the Start-page card performs its own action instead. */
		const PLUGIN_KIND = "local-side-chat";
		/** Tab kind of the official side conversation plugin (`SidechatTab` type). */
		const OFFICIAL_TAB_KIND = "sidechat";
		/** Resource-address prefix of the official plugin's side conversation tabs. */
		const OFFICIAL_ADDRESS_PREFIX = "dsh-resource://sidechat/session/";
		/**
		* Address one side conversation tab in the official plugin's resource protocol.
		* @param sessionId - child Session identity.
		* @returns the canonical `dsh-resource://` address.
		*/
		function sidechatAddress(sessionId) {
			return `${OFFICIAL_ADDRESS_PREFIX}${encodeURIComponent(sessionId)}`;
		}
		/**
		* Read the child Session identity out of one side conversation tab address.
		* @param address - tab content address.
		* @returns the child Session identity, or undefined for another resource.
		*/
		function sidechatSessionOf(address) {
			if (!address.startsWith("dsh-resource://sidechat/session/")) return void 0;
			const encoded = address.slice(32);
			if (encoded === "" || /[/?#]/u.test(encoded)) return void 0;
			try {
				return decodeURIComponent(encoded);
			} catch {
				return;
			}
		}
		//#endregion
		//#region \0dsh-css-module:/Users/mono/code/dsh-side-chat/src/client/guide.module.css.mjs
		var guide_module_css_default = {
			"description": "WkV7qa_description",
			"entry": "WkV7qa_entry",
			"icon": "WkV7qa_icon",
			"key": "WkV7qa_key",
			"keys": "WkV7qa_keys",
			"quoteOnlyAction": "WkV7qa_quoteOnlyAction",
			"selectionAction": "WkV7qa_selectionAction",
			"selectionActions": "WkV7qa_selectionActions",
			"selectionDivider": "WkV7qa_selectionDivider",
			"separator": "WkV7qa_separator",
			"text": "WkV7qa_text",
			"title": "WkV7qa_title"
		};
		//#endregion
		//#region src/client/ask.tsx
		/** Selection action offering the shipped Quote action plus Ask sidechat. */
		/**
		* Render Quote text and Ask sidechat for one selection.
		* @param props - selection surface, source input actions and injected copy.
		* @returns the two action buttons.
		*/
		function AskSideChatAction({ dismiss, readText, clearSelection, inputActions, quoteLabel, askLabel, canAsk, ask }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const takeText = () => {
				const text = readText();
				if (text === null) dismiss();
				return text;
			};
			const quote = () => {
				const text = takeText();
				if (text === null) return;
				if (!inputActions.insertQuote(text)) return;
				clearSelection();
				dismiss();
			};
			const askSide = () => {
				const text = takeText();
				if (text === null) return;
				setBusy(true);
				clearSelection();
				dismiss();
				ask(text).finally(() => {
					setBusy(false);
				});
			};
			if (!canAsk) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: guide_module_css_default.quoteOnlyAction,
				onPointerDown: (event) => {
					event.preventDefault();
				},
				onClick: quote,
				children: quoteLabel
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: guide_module_css_default.selectionActions,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: guide_module_css_default.selectionAction,
						onPointerDown: (event) => {
							event.preventDefault();
						},
						onClick: quote,
						children: quoteLabel
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.selectionDivider,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: guide_module_css_default.selectionAction,
						disabled: busy,
						onPointerDown: (event) => {
							event.preventDefault();
						},
						onClick: askSide,
						children: askLabel
					})
				]
			});
		}
		//#endregion
		//#region src/client/icon.tsx
		/**
		* @param size - rendered edge length in px; the guide draws it at 22/26.
		* @returns the SVG glyph.
		*/
		function SideChatIcon({ size = 22 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 36 36",
				fill: "none",
				"aria-hidden": "true",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13.5 7.5h-7A2.5 2.5 0 0 0 4 10v5.5A2.5 2.5 0 0 0 6.5 18H8v3.4c0 .7.8 1 1.3.5l3.9-3.9h.3a2.5 2.5 0 0 0 2.5-2.5V10a2.5 2.5 0 0 0-2.5-2.5Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M22.5 16h7a2.5 2.5 0 0 1 2.5 2.5V24a2.5 2.5 0 0 1-2.5 2.5H28v3.4c0 .7-.8 1-1.3.5l-3.9-3.9h-.3a2.5 2.5 0 0 1-2.5-2.5v-5.5A2.5 2.5 0 0 1 22.5 16Z" })]
			});
		}
		//#endregion
		//#region src/client/guide.tsx
		/** One effective shortcut's keycaps, matching the shipped guide capsules. */
		function ShortcutHint({ keys }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: guide_module_css_default.keys,
				"aria-hidden": "true",
				children: keys.map((key, index) => key === "+" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", {
					className: guide_module_css_default.separator,
					children: "+"
				}, index) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", {
					className: guide_module_css_default.key,
					children: key
				}, index))
			});
		}
		/**
		* Render the guide row: one full-width card that starts a side conversation.
		* @param props - resolved title/description, provider kind and the injected action.
		* @returns the card.
		*/
		function SideChatGuide({ title, description, kind, open, shortcutKeys }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: guide_module_css_default.entry,
				"data-sidebar-right-guide-entry": kind,
				"aria-label": description === void 0 ? title : `${title} ${description}`,
				onClick: open,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.icon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SideChatIcon, { size: description === void 0 ? 22 : 26 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: guide_module_css_default.text,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: guide_module_css_default.title,
							children: title
						}), description === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: guide_module_css_default.description,
							children: description
						})]
					}),
					shortcutKeys === void 0 || shortcutKeys.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutHint, { keys: shortcutKeys })
				]
			});
		}
		//#endregion
		//#region src/title.ts
		/** Default side conversation titles shared by the Client and Host halves. */
		/** First default title; later ones append their one-based index. */
		const SIDE_CHAT_TITLE = "Side chat";
		/** The pattern a side chat keeps until its first user message gets a generated title. */
		const SIDE_CHAT_TITLE_PATTERN = /^Side chat(?: (\d+))?$/u;
		/**
		* Build the default title for one creation index.
		* @param index - one-based side chat index within the source Session.
		* @returns `Side chat` for the first, `Side chat N` afterwards.
		*/
		function sideChatTitleForIndex(index) {
			return index <= 1 ? SIDE_CHAT_TITLE : `${SIDE_CHAT_TITLE} ${index}`;
		}
		/**
		* Read a default title's one-based index.
		* @param title - candidate title.
		* @returns the index, or undefined when the title is not one of the defaults.
		*/
		function defaultSideChatIndex(title) {
			if (title === void 0) return void 0;
			const match = SIDE_CHAT_TITLE_PATTERN.exec(title);
			if (match === null) return void 0;
			const index = match[1];
			return index === void 0 ? 1 : Number(index);
		}
		//#endregion
		//#region src/client/title.ts
		/** Ordinal ledger and next free number for default side chat titles. */
		/**
		* Reconcile one source's open side chat ordinals against the tracked map.
		*
		* Stored ordinals survive auto-renames while their tab stays open. Closed
		* tabs drop out of `openIds` and release their number. An open tab without a
		* stored ordinal is seeded from its default-looking title, then given the
		* smallest remaining number so content tabs still occupy a sequence slot.
		* @param openIds - child Session ids of currently open side chat tabs.
		* @param stored - last known ordinal per child Session id.
		* @param titleOf - current display title reader for one child Session.
		* @returns unique ordinals for the open tabs.
		*/
		function reconcileSideChatOrdinals(openIds, stored, titleOf) {
			const ordinals = /* @__PURE__ */ new Map();
			const used = /* @__PURE__ */ new Set();
			for (const id of openIds) {
				const value = stored.get(id);
				if (value === void 0 || !Number.isInteger(value) || value < 1 || used.has(value)) continue;
				ordinals.set(id, value);
				used.add(value);
			}
			for (const id of openIds) {
				if (ordinals.has(id)) continue;
				const value = defaultSideChatIndex(titleOf(id));
				if (value === void 0 || used.has(value)) continue;
				ordinals.set(id, value);
				used.add(value);
			}
			for (const id of openIds) {
				if (ordinals.has(id)) continue;
				let value = 1;
				while (used.has(value)) value += 1;
				ordinals.set(id, value);
				used.add(value);
			}
			return ordinals;
		}
		/**
		* Find the smallest free one-based ordinal.
		* @param ordinals - ordinals currently occupied by open tabs.
		* @returns the first unoccupied number.
		*/
		function nextSideChatOrdinal(ordinals) {
			const used = new Set(ordinals.values());
			let index = 1;
			while (used.has(index)) index += 1;
			return index;
		}
		//#endregion
		//#region src/client/sidechat.ts
		/** Side-conversation creation through the official experimental plugin. */
		/** Creation queues per source Session, so rapid clicks cannot reuse one default title. */
		const queues = /* @__PURE__ */ new Map();
		/** Default titles assigned by this client, ahead of the Session list propagating the rename. */
		const assignedTitles = /* @__PURE__ */ new Map();
		/** Per mount, the ordinal assigned to each open side chat tab of one source. */
		const ordinalStates = /* @__PURE__ */ new WeakMap();
		/**
		* Read this mount's ordinal ledger for one source.
		* @param host - host context identity; one mount keeps one ledger.
		* @param sourceId - source Session identity.
		* @returns mutable ordinal map; callers reconcile it before assigning.
		*/
		function ordinalLedger(host, sourceId) {
			let bySource = ordinalStates.get(host);
			if (bySource === void 0) {
				bySource = /* @__PURE__ */ new Map();
				ordinalStates.set(host, bySource);
			}
			let ledger = bySource.get(sourceId);
			if (ledger === void 0) {
				ledger = /* @__PURE__ */ new Map();
				bySource.set(sourceId, ledger);
			}
			return ledger;
		}
		/**
		* Reconcile open-tab ordinals and reserve the next free one.
		* @param host - host context with the right-Sidebar navigation.
		* @param sourceId - source Session identity.
		* @returns the reserved ordinal and its default title.
		*/
		function planDefaultTitle(host, sourceId) {
			const ledger = ordinalLedger(host, sourceId);
			const byId = host.sessions.list.getSnapshot().byId;
			const ordinals = reconcileSideChatOrdinals(openSideChatIds(host, sourceId), ledger, (id) => {
				const summary = byId[id];
				return summary?.title ?? summary?.displayTitle ?? assignedTitles.get(id);
			});
			ledger.clear();
			for (const [id, value] of ordinals) ledger.set(id, value);
			const ordinal = nextSideChatOrdinal(ordinals);
			return {
				ordinal,
				title: sideChatTitleForIndex(ordinal)
			};
		}
		/**
		* Read the open side chat child Sessions of one source and drop assignment
		* entries for tabs the user has closed.
		* @param host - host context with the right-Sidebar navigation.
		* @param sourceId - source Session identity.
		* @returns open child Session ids in tab order.
		*/
		function openSideChatIds(host, sourceId) {
			const ids = [];
			for (const tab of host.sidebarRight.tabsIn(sourceId)) {
				if (tab.kind !== "sidechat") continue;
				const id = sidechatSessionOf(tab.contentId);
				if (id !== void 0) ids.push(id);
			}
			for (const id of assignedTitles.keys()) if (!ids.includes(id)) assignedTitles.delete(id);
			return ids;
		}
		/**
		* Run one creation after the previous creation for the same source settles.
		* @param key - source Session identity.
		* @param task - creation work.
		* @returns the task result.
		*/
		function serialize(key, task) {
			const next = (queues.get(key) ?? Promise.resolve()).then(task, task);
			const tracked = next.catch(() => void 0);
			queues.set(key, tracked);
			tracked.then(() => {
				if (queues.get(key) === tracked) queues.delete(key);
			});
			return next;
		}
		/**
		* Wait until the Client lists the child Session. The tab's resource retain
		* requires the listing; the Host's event stream has no ordering against the
		* fork response, so the announcement (or a list refresh) can land after it.
		* @param sessions - client Session list service.
		* @param childId - Session identity returned by the fork.
		* @returns resolves once the listing contains the child.
		*/
		function listed(sessions, childId) {
			const { list } = sessions;
			if (list.getSnapshot().byId[childId] !== void 0) return Promise.resolve();
			return new Promise((resolve) => {
				const unsubscribe = list.subscribe(() => {
					if (list.getSnapshot().byId[childId] === void 0) return;
					unsubscribe();
					resolve();
				});
			});
		}
		/**
		* Give one new child its default title. A rename failure never blocks opening
		* the conversation; the next creation still derives a fresh index.
		* @param host - Client context with the Session Remote and Session list.
		* @param sourceId - source Session identity.
		* @param childId - forked child Session identity.
		* @returns resolves after the rename attempt.
		*/
		async function renameDefault(host, sourceId, childId, ordinal, title) {
			ordinalLedger(host, sourceId).set(childId, ordinal);
			const session = host.remote.session;
			if (session === void 0) return;
			try {
				const result = await session.rename({
					sessionId: childId,
					title
				});
				if (result.ok) assignedTitles.set(childId, title);
				else host.logger?.warn(`side-chat-extras: default title rename failed (${result.error.code})`);
			} catch (error) {
				host.logger?.warn(`side-chat-extras: default title rename failed (${String(error)})`);
			}
		}
		/**
		* Fork a fresh side conversation from `sessionId` through the official plugin's
		* Remote, name it with the next default title, then reveal its right-Sidebar
		* tab. The official Host half records the child on its source, applies the
		* side-conversation fork semantics and enforces its refusals (blank source,
		* subagent source, side source); this bundle only names the source and opens
		* the result.
		* @param host - Client context carrying the Remote and Sidebar navigation.
		* @param sessionId - source Session identity.
		* @returns the new side conversation's Session identity.
		* @throws when the official plugin is not active or the fork is refused.
		*/
		async function openNewSideChat(host, sessionId) {
			return serialize(sessionId, async () => {
				const remote = host.remote.sidechat;
				if (remote === void 0) throw new Error("side chat: the official side conversation plugin is not active");
				const result = await remote.fork({ sessionId });
				if (!result.ok) throw new Error(`side chat: the fork was refused (${result.error.code})`);
				const childId = result.value.sessionId;
				await listed(host.sessions, childId);
				const { ordinal, title } = planDefaultTitle(host, sessionId);
				host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND });
				await renameDefault(host, sessionId, childId, ordinal, title);
				return childId;
			});
		}
		//#endregion
		//#region src/client/shortcut.ts
		/**
		* The Web shortcut service only admits a small browser-safe set of editable
		* defaults; Command+; is not among them. Register the action as a fixed input
		* action instead, then handle the gesture directly.
		*/
		const SIDE_CHAT_SHORTCUT_ID = "sidechat.new";
		/**
		* Keycap labels for the fixed action on one platform.
		* @param platform - receiving device platform.
		* @returns keycap labels matching DSH's presentation.
		*/
		function shortcutKeysForPlatform(platform) {
			return platform === "macos" ? ["⌘", ";"] : ["Ctrl", ";"];
		}
		//#endregion
		//#region src/client/mount.ts
		/**
		* Client contributions: declare the guide card's holder tab type, register the
		* card in the right Sidebar Start page, and contribute the keyboard command.
		*/
		/** Ascending Start-page position: after Workspace files (10) and New terminal (20). */
		const GUIDE_ORDER = 30;
		/**
		* Open one side conversation for a mounted Session and report local failures.
		* @param ctx - Client context with the Remote, sessions and Sidebar services.
		* @param sessionId - source Session identity.
		* @param t - bundle translator for the warning text.
		* @returns nothing; creation settles in the background.
		*/
		function startSideChat(ctx, sessionId, t) {
			openNewSideChat(ctx, sessionId).catch((error) => {
				ctx.logger?.warn(`side-chat: ${t("openFailed")} (${String(error)})`);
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
		async function awaitChildBinding(ctx, childId) {
			for (let attempt = 0; attempt < 120; attempt += 1) {
				const binding = ctx.sessions.binding(childId);
				if (binding !== void 0) return binding;
				await new Promise((resolve) => setTimeout(resolve, 25));
			}
			throw new Error("side chat: the child Session was not retained in time");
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
		function activeSideChatId(ctx) {
			const active = ctx.sidebarRight.active();
			if (active === void 0 || active.kind !== "sidechat") return void 0;
			return sidechatSessionOf(active.contentId);
		}
		/**
		* Put the selected text into one side chat's composer, waiting for its binding
		* and draft machine to settle.
		* @param ctx - Client context owning the Session list and input registry.
		* @param childId - target side chat Session identity.
		* @param text - selected text.
		* @returns whether the quote was inserted.
		*/
		async function insertSideChatQuote(ctx, childId, text) {
			try {
				const binding = await awaitChildBinding(ctx, childId);
				for (let attempt = 0; attempt < 120; attempt += 1) {
					try {
						const input = ctx.conversation.input.for(binding.ctx);
						if (input.state.getSnapshot().phase === "plain" && input.insertQuote(text)) return true;
					} catch {}
					await new Promise((resolve) => setTimeout(resolve, 25));
				}
			} catch (error) {
				ctx.logger?.warn(`side-chat: ${String(error)}`);
			}
			return false;
		}
		/**
		* Ask from a selection: reuse the active side chat when there is one, otherwise
		* fork a fresh side chat and quote into it.
		* @param ctx - Client context with the Remote, Session list and input registry.
		* @param sourceId - source conversation identity.
		* @param text - selected text.
		* @returns completion after the insertion attempt.
		*/
		async function askSideChat(ctx, sourceId, text) {
			try {
				if (!await insertSideChatQuote(ctx, activeSideChatId(ctx) ?? await openNewSideChat(ctx, sourceId), text)) ctx.logger?.warn("side-chat: could not insert the quote into the side chat");
			} catch (error) {
				ctx.logger?.warn(`side-chat: ${String(error)}`);
			}
		}
		/**
		* Register the holder tab type that declares the Start-page card, the card
		* itself, and the Command+; keyboard command.
		* @param ctx - Client scope that owns the official plugin's `sidechat` Remote.
		*/
		function mountSideChatExtras(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.sidebarRightTabs.register({
				id: PLUGIN_ID,
				kind: PLUGIN_KIND,
				title: () => t("title"),
				guide: [{
					id: "new",
					order: GUIDE_ORDER,
					title: () => t("title"),
					description: () => t("description"),
					icon: SideChatIcon
				}]
			}), "side-chat: Start-page guide declaration");
			ctx.effect(() => ctx.slots.inject("sidebar.right.tab.guide.entry", () => ctx.slots.register({
				name: "sidebar.right.tab.guide.entry",
				key: PLUGIN_ID,
				inject: (sessionId) => ({
					open: () => {
						startSideChat(ctx, sessionId, t);
					},
					shortcutKeys: shortcutKeysForPlatform(ctx.shortcuts.platform)
				})
			}, SideChatGuide)), "side-chat: Start-page card");
			ctx.effect(() => ctx.uiConversation.interactions.register({
				id: "sidechat.ask",
				onInteraction(request) {
					if (request.trigger !== "selection" || request.readText() === null) return;
					const binding = ctx.sessions.binding(request.sessionId);
					if (binding === void 0) return;
					const session = binding.session.getSnapshot();
					if (session.removed || session.blank) return;
					if (session.subagent !== null && session.subagent.address.mode !== "continuable") return;
					const row = ctx.sessions.list.getSnapshot().byId[request.sessionId];
					if (row === void 0 || row.blank || row.origin === "subagent" || row.origin === "side") return;
					request.open();
				}
			}), "side-chat: Ask sidechat interaction");
			for (const [key, priority] of [["quote", -1], ["sidechat.ask", 0]]) ctx.effect(() => ctx.slots.inject("conversation.chat.text-interaction", () => ctx.slots.register({
				name: "conversation.chat.text-interaction",
				key,
				priority,
				inject: (sessionId) => {
					const row = ctx.sessions.list.getSnapshot().byId[sessionId];
					return {
						quoteLabel: t("quoteText"),
						askLabel: t("askSideChat"),
						canAsk: row !== void 0 && !row.blank && row.origin !== "subagent" && row.origin !== "side",
						ask: (text) => askSideChat(ctx, sessionId, text)
					};
				}
			}, AskSideChatAction)), `side-chat: text interaction (${key})`);
			ctx.effect(() => {
				try {
					const disposeFixed = ctx.shortcuts.registerFixed({
						id: SIDE_CHAT_SHORTCUT_ID,
						label: () => t("shortcutNew"),
						keys: shortcutKeysForPlatform(ctx.shortcuts.platform),
						bindings: [{
							code: "Semicolon",
							modifiers: ["primary"]
						}],
						group: "application"
					});
					const disposeInput = ctx.shortcuts.observeFixedInput((input) => {
						if (input.type !== "keydown") return;
						const gesture = input.gesture;
						if (gesture.code !== "Semicolon" || gesture.repeat || gesture.composing || gesture.defaultPrevented) return;
						if (!(ctx.shortcuts.platform === "macos" ? gesture.meta : gesture.control) || gesture.alt || gesture.shift) return;
						if (input.context.modal !== null) return;
						if (input.context.region !== "page" && input.context.region !== "editable") return;
						const source = ctx.sidebarRight.mounted.getSnapshot();
						if (source === void 0) return;
						const row = ctx.sessions.list.getSnapshot().byId[source];
						if (row === void 0 || row.blank || row.origin === "subagent" || row.origin === "side") return;
						input.consume();
						startSideChat(ctx, source, t);
					});
					return () => {
						disposeInput();
						disposeFixed();
					};
				} catch (error) {
					ctx.logger?.warn(`side-chat: shortcut registration failed (${String(error)})`);
					return () => {};
				}
			}, "side-chat: Command+; fixed shortcut");
		}
		//#endregion
		//#region src/client/index.ts
		/** Services required before this bundle's UI can mount. */
		const inject = [
			"remote",
			"slots",
			"locale",
			"sessions",
			"shortcuts",
			"sidebarRight",
			"sidebarRightTabs",
			"uiConversation",
			"conversation"
		];
		/**
		* Register the bundle's copy, then mount its UI once the official side
		* conversation plugin provides `remote.sidechat`. A profile without that
		* plugin keeps this bundle loaded but inert.
		* @param ctx - Client root.
		* @returns the disposer for every registration.
		*/
		async function apply(ctx) {
			for (const [locale, dictionary] of Object.entries(dictionaries)) ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`);
			const ui = ctx.inject(["remote.sidechat", "remote.session"], mountSideChatExtras);
			try {
				await ui;
			} catch (error) {
				await ui.dispose();
				throw error;
			}
			return async () => {
				await ui.dispose();
			};
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	},
	meta: () => ({ stylesheets: { "src/client/guide.module.css": { text: () => ".WkV7qa_entry{box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsl-guide-entry-radius);background:var(--dsw-alias-bg-layer-1);width:100%;min-height:56px;color:inherit;font:inherit;text-align:left;cursor:pointer;align-items:center;gap:14px;padding:14px 20px;display:flex;position:relative;overflow:hidden}@media (hover:hover){.WkV7qa_entry:hover{background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1))}}.WkV7qa_entry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,currentColor);outline-offset:-2px}.WkV7qa_icon{width:26px;height:26px;color:var(--dsw-alias-label-secondary);flex:none;justify-content:center;align-items:center;display:flex;position:relative}.WkV7qa_text{flex-direction:column;flex:1;gap:3px;min-width:0;display:flex;position:relative}.WkV7qa_title{color:var(--dsw-alias-label-primary);white-space:nowrap;text-overflow:ellipsis;font-size:14px;line-height:1.4;overflow:hidden}.WkV7qa_description{color:var(--dsw-alias-label-tertiary);white-space:nowrap;text-overflow:ellipsis;font-size:11px;line-height:1.4;overflow:hidden}.WkV7qa_keys{color:var(--dsw-alias-label-tertiary);white-space:nowrap;flex:none;align-items:center;gap:3px;font-size:12px;line-height:16px;display:inline-flex}.WkV7qa_key{box-sizing:border-box;font:inherit;justify-content:center;align-items:center;display:inline-flex}.WkV7qa_separator{font:inherit}[data-sidebar-right-session] [data-dockkit-tab],[data-dockkit-strip-tabs] [data-dockkit-tab]{min-width:136px}.WkV7qa_selectionActions{corner-shape:round;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);height:36px;box-shadow:var(--dsw-elevation-panel);border:none;border-radius:999px;align-items:center;padding:0 4px;display:inline-flex}.WkV7qa_selectionAction{height:28px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;background:0 0;border:none;border-radius:999px;padding:0 10px}.WkV7qa_selectionAction:disabled{cursor:default;opacity:.55}.WkV7qa_selectionAction:focus-visible{background:var(--dsw-alias-button-floating-hover)}@media (hover:hover){.WkV7qa_selectionAction:hover:not(:disabled){background:var(--dsw-alias-button-floating-hover)}}.WkV7qa_selectionDivider{background:var(--dsw-alias-border-l3);flex:none;width:.5px;height:16px;margin:0 2px}.WkV7qa_quoteOnlyAction{corner-shape:round;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;border:none;border-radius:999px;padding:5px 10px}.WkV7qa_quoteOnlyAction:focus-visible{background:var(--dsw-alias-button-floating-hover)}@media (hover:hover){.WkV7qa_quoteOnlyAction:hover{background:var(--dsw-alias-button-floating-hover)}}" } } })
});

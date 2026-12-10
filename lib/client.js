window.__ModuleLoader__.load({
	id: "@local/dsh-side-chat-extras",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** Localized Start-page card copy for the side chat bundle. */
		/** Client locale namespace of this bundle. */
		const NS = "sideChatExtras";
		/** Chinese copy. */
		const zh = {
			title: "侧边聊天",
			description: "新开一个侧边对话，在右侧栏继续",
			openFailed: "无法创建侧边对话，请稍后再试"
		};
		/** English copy; every other built-in locale falls back to it for now. */
		const en = {
			title: "Side chat",
			description: "Start a new side conversation in the right sidebar",
			openFailed: "Could not start a side conversation. Try again later."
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
		/**
		* Stable identities this bundle composes: its own plugin key plus the surfaces
		* of the official experimental side conversation plugin it builds on.
		*
		* These official names (`sidechat` tab kind, resource address and Remote
		* namespace) are conventions of that package rather than published protocol;
		* they live here so a version bump touches one place.
		*/
		/** Package identity: Client bundle id and the guide card's slot key. */
		const PLUGIN_ID = "@local/dsh-side-chat-extras";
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
		//#endregion
		//#region \0dsh-css-module:/Users/mono/code/dsh-side-chat/src/client/guide.module.css.mjs
		var guide_module_css_default = {
			"description": "WkV7qa_description",
			"entry": "WkV7qa_entry",
			"icon": "WkV7qa_icon",
			"text": "WkV7qa_text",
			"title": "WkV7qa_title"
		};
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
		/**
		* Render the guide row: one full-width card that starts a side conversation.
		* @param props - resolved title/description, provider kind and the injected action.
		* @returns the card.
		*/
		function SideChatGuide({ title, description, kind, open }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: guide_module_css_default.entry,
				"data-sidebar-right-guide-entry": kind,
				"aria-label": description === void 0 ? title : `${title} ${description}`,
				onClick: open,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: guide_module_css_default.icon,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SideChatIcon, { size: description === void 0 ? 22 : 26 })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: guide_module_css_default.text,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.title,
						children: title
					}), description === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.description,
						children: description
					})]
				})]
			});
		}
		//#endregion
		//#region src/client/sidechat.ts
		/** Side-conversation creation through the official experimental plugin. */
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
		* Fork a fresh side conversation from `sessionId` through the official plugin's
		* Remote, then reveal its right-Sidebar tab. The official Host half records the
		* child on its source, applies the side-conversation fork semantics and enforces
		* its refusals (blank source, subagent source, side source); this bundle only
		* names the source and opens the result.
		* @param host - Client context carrying the Remote and Sidebar navigation.
		* @param sessionId - source Session identity.
		* @returns the new side conversation's Session identity.
		* @throws when the official plugin is not active or the fork is refused.
		*/
		async function openNewSideChat(host, sessionId) {
			const remote = host.remote.sidechat;
			if (remote === void 0) throw new Error("side chat: the official side conversation plugin is not active");
			const result = await remote.fork({ sessionId });
			if (!result.ok) throw new Error(`side chat: the fork was refused (${result.error.code})`);
			const childId = result.value.sessionId;
			await listed(host.sessions, childId);
			host.sidebarRight.openResourceIn(sessionId, sidechatAddress(childId), { kind: OFFICIAL_TAB_KIND });
			return childId;
		}
		//#endregion
		//#region src/client/mount.ts
		/**
		* Client contributions: declare the guide card's holder tab type and register
		* the card in the right Sidebar Start page.
		*/
		/** Ascending Start-page position: after Workspace files (10) and New terminal (20). */
		const GUIDE_ORDER = 30;
		/**
		* Register the holder tab type that declares the Start-page card, then the card
		* itself. The card runs its own action instead of opening the holder type.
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
				locale: NS,
				inject: (sessionId) => ({ open: () => {
					openNewSideChat(ctx, sessionId).catch((error) => {
						ctx.logger?.warn(`side-chat: ${t("openFailed")} (${String(error)})`);
					});
				} })
			}, SideChatGuide)), "side-chat: Start-page card");
		}
		//#endregion
		//#region src/client/index.ts
		/** Services required before this bundle's UI can mount. */
		const inject = [
			"remote",
			"slots",
			"locale",
			"sessions",
			"sidebarRight",
			"sidebarRightTabs"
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
			const ui = ctx.inject(["remote.sidechat"], mountSideChatExtras);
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
	meta: () => ({ stylesheets: { "src/client/guide.module.css": { text: () => ".WkV7qa_entry{box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsl-guide-entry-radius);background:var(--dsw-alias-bg-layer-1);width:100%;min-height:56px;color:inherit;font:inherit;text-align:left;cursor:pointer;align-items:center;gap:14px;padding:14px 20px;display:flex;position:relative;overflow:hidden}@media (hover:hover){.WkV7qa_entry:hover{background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1))}}.WkV7qa_entry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,currentColor);outline-offset:-2px}.WkV7qa_icon{width:26px;height:26px;color:var(--dsw-alias-label-secondary);flex:none;justify-content:center;align-items:center;display:flex;position:relative}.WkV7qa_text{flex-direction:column;flex:1;gap:3px;min-width:0;display:flex;position:relative}.WkV7qa_title{color:var(--dsw-alias-label-primary);white-space:nowrap;text-overflow:ellipsis;font-size:14px;line-height:1.4;overflow:hidden}.WkV7qa_description{color:var(--dsw-alias-label-tertiary);white-space:nowrap;text-overflow:ellipsis;font-size:11px;line-height:1.4;overflow:hidden}" } } })
});

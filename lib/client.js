window.__ModuleLoader__.load({
	id: "@mono-kit/dsh-side-chat-extras",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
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
			quoteText: "引用文本",
			settingsTitle: "侧聊扩展",
			settingsIntro: "配置侧聊入口、Ask 行为与序号记录。",
			askEnabled: "在选中文字浮层显示 Ask in side chat",
			askHint: "关闭后只保留官方的 Quote text。",
			reuseActive: "Ask 时优先复用当前 active 的侧聊",
			reuseActiveHint: "关闭后每次 Ask 都会新建侧聊。",
			reuseHint: "关闭后每次 Ask 都会新建一个侧聊。",
			settingsUnavailable: "Host 设置服务当前不可用；修改只能保存在当前页面。",
			saveFailed: "设置保存失败",
			createFailed: "无法创建侧边对话，请稍后再试。",
			askFailed: "无法把引用写入侧聊。",
			close: "关闭",
			installHint: "需要先安装官方 Side chat 插件",
			installAction: "安装官方插件",
			installInstalling: "正在安装…",
			installActivating: "已安装，正在激活…",
			installSuccess: "官方 Side chat 插件已安装",
			installRestart: "已安装/启用；如未生效请重启 DSH",
			installFailed: "安装官方 Side chat 插件失败",
			installUnavailable: "当前 profile 不支持自动安装，请到 Plugins 安装官方 Side chat 插件",
			installAlreadyEnabled: "已安装并启用；若未生效请重启 DSH",
			installVersionMismatch: "已安装的官方插件版本与当前 DSH 不匹配，请到 Plugins 更新",
			installActivationTimeout: "安装/启用已完成，但官方插件未激活；请重启 DSH 后重试",
			forkUnavailable: "当前会话没有可用的已开始轮次，无法创建侧聊；先发送一条消息后再试。",
			forkBadSource: "当前会话不能创建侧聊（subagent 或 side 会话不可作为源）。",
			workspaceAttachFailed: "侧聊已创建，但无法加入当前 Workspace。",
			sourceNotFound: "源会话不存在，请刷新后重试。",
			officialInactive: "官方 Side chat 插件未激活；请在 Plugins 启用或重启 DSH。",
			officialPanelTitle: "官方 Side chat 插件",
			officialPanelHint: "检测安装版本是否与当前 DSH 构建匹配，并安装 catalog 对应版本。",
			officialExpectedVersion: "DSH 对应版本",
			officialInstalledVersion: "已安装版本",
			officialStatus: "状态",
			officialStatusNotInstalled: "未安装",
			officialStatusDisabled: "已安装，未启用",
			officialStatusMismatch: "版本不匹配",
			officialStatusPending: "已启用，等待激活",
			officialStatusRunning: "运行中",
			officialActionInstall: "安装对应版本",
			officialActionUpdate: "更新到对应版本",
			officialActionEnable: "启用",
			officialActionActivate: "重新激活",
			officialActionRefresh: "重新检测",
			officialChecking: "正在检测…",
			officialManagerUnavailable: "Plugin Manager 当前不可用",
			officialMinimumVersion: "最低支持版本",
			officialStatusBelowMinimum: "已安装版本低于最低要求",
			officialStatusTargetBelowMinimum: "目标版本低于最低要求，已禁止安装",
			installBelowMinimum: "官方插件版本低于最低要求，已禁止安装",
			officialCheckedSuccess: "检测成功",
			officialCheckedFailed: "检测失败",
			officialCheckedUnknownError: "未知错误"
		};
		/** English copy; every other built-in locale falls back to it for now. */
		const en = {
			title: "Side chat",
			description: "Start a new side conversation in the right sidebar",
			openFailed: "Could not start a side conversation. Try again later.",
			shortcutNew: "New side chat",
			askSideChat: "Ask in side chat",
			quoteText: "Quote text",
			settingsTitle: "Side chat extras",
			settingsIntro: "Configure the side chat entry, Ask behavior and numbering.",
			askEnabled: "Show Ask in side chat in the text selection surface",
			askHint: "When off, only the shipped Quote text action remains.",
			reuseActive: "Reuse the active side chat when asking",
			reuseActiveHint: "When off, every Ask forks a new side chat.",
			reuseHint: "When off, every Ask forks a new side chat.",
			settingsUnavailable: "Host settings are unavailable; changes stay in this page only.",
			saveFailed: "Could not save settings",
			createFailed: "Could not create a side chat. Try again.",
			askFailed: "Could not add the quote to the side chat.",
			close: "Close",
			installHint: "The official Side chat plugin is required",
			installAction: "Install official plugin",
			installInstalling: "Installing…",
			installActivating: "Installed, activating…",
			installSuccess: "Official Side chat plugin installed",
			installRestart: "Installed/enabled; restart DSH if it does not appear",
			installFailed: "Could not install the official Side chat plugin",
			installUnavailable: "This profile cannot install it automatically; use Plugins to install the official Side chat plugin",
			installAlreadyEnabled: "Installed and enabled; restart DSH if it does not appear",
			installVersionMismatch: "The installed official plugin version does not match this DSH; update it in Plugins",
			installActivationTimeout: "Installed/enabled, but the official plugin did not activate; restart DSH and retry",
			forkUnavailable: "This conversation has no started turn to fork; send a message first, then try again.",
			forkBadSource: "This conversation cannot start a side chat (subagent or side conversations are not valid sources).",
			workspaceAttachFailed: "The side chat was created but could not join the current workspace.",
			sourceNotFound: "The source conversation no longer exists; refresh and retry.",
			officialInactive: "The official Side chat plugin is not active; enable it in Plugins or restart DSH.",
			officialPanelTitle: "Official Side chat plugin",
			officialPanelHint: "Check whether the installed version matches this DSH build, and install the paired catalog version.",
			officialExpectedVersion: "DSH-paired version",
			officialInstalledVersion: "Installed version",
			officialStatus: "Status",
			officialStatusNotInstalled: "Not installed",
			officialStatusDisabled: "Installed, disabled",
			officialStatusMismatch: "Version mismatch",
			officialStatusPending: "Enabled, waiting for activation",
			officialStatusRunning: "Running",
			officialActionInstall: "Install paired version",
			officialActionUpdate: "Update to paired version",
			officialActionEnable: "Enable",
			officialActionActivate: "Reactivate",
			officialActionRefresh: "Check again",
			officialChecking: "Checking…",
			officialManagerUnavailable: "Plugin Manager is unavailable",
			officialMinimumVersion: "Minimum supported version",
			officialStatusBelowMinimum: "Installed version is below the minimum",
			officialStatusTargetBelowMinimum: "Target version is below the minimum; installation blocked",
			installBelowMinimum: "The official plugin target is below the minimum version; installation blocked",
			officialCheckedSuccess: "Check succeeded",
			officialCheckedFailed: "Check failed",
			officialCheckedUnknownError: "unknown error"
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
		//#region src/settings-shared.ts
		/** Settings namespace and value shapes shared by the Host Config and browser page. */
		/** Profile entry id that owns this bundle's live configuration. */
		const SETTINGS_NAMESPACE = "mono-kit-side-chat-extras";
		/** Defaults applied before the Host's Settings namespace is read. */
		const DEFAULT_SETTINGS = {
			askInSideChat: true,
			reuseActiveSideChat: true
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
			"generalRow": "WkV7qa_generalRow",
			"generalSettings": "WkV7qa_generalSettings",
			"icon": "WkV7qa_icon",
			"installAction": "WkV7qa_installAction",
			"key": "WkV7qa_key",
			"keys": "WkV7qa_keys",
			"officialCard": "WkV7qa_officialCard",
			"officialCheckArea": "WkV7qa_officialCheckArea",
			"officialCheckError": "WkV7qa_officialCheckError",
			"officialCheckSuccess": "WkV7qa_officialCheckSuccess",
			"officialError": "WkV7qa_officialError",
			"officialHeader": "WkV7qa_officialHeader",
			"officialHint": "WkV7qa_officialHint",
			"officialLabel": "WkV7qa_officialLabel",
			"officialPackage": "WkV7qa_officialPackage",
			"officialPanel": "WkV7qa_officialPanel",
			"officialRow": "WkV7qa_officialRow",
			"officialRowMain": "WkV7qa_officialRowMain",
			"officialState": "WkV7qa_officialState",
			"officialStateOn": "WkV7qa_officialStateOn",
			"officialValue": "WkV7qa_officialValue",
			"quoteOnlyAction": "WkV7qa_quoteOnlyAction",
			"selectionAction": "WkV7qa_selectionAction",
			"selectionActions": "WkV7qa_selectionActions",
			"selectionDivider": "WkV7qa_selectionDivider",
			"separator": "WkV7qa_separator",
			"settingsActions": "WkV7qa_settingsActions",
			"settingsButton": "WkV7qa_settingsButton",
			"settingsCard": "WkV7qa_settingsCard",
			"settingsCheckbox": "WkV7qa_settingsCheckbox",
			"settingsError": "WkV7qa_settingsError",
			"settingsHeader": "WkV7qa_settingsHeader",
			"settingsHint": "WkV7qa_settingsHint",
			"settingsIntro": "WkV7qa_settingsIntro",
			"settingsLabel": "WkV7qa_settingsLabel",
			"settingsNotice": "WkV7qa_settingsNotice",
			"settingsPage": "WkV7qa_settingsPage",
			"settingsRow": "WkV7qa_settingsRow",
			"settingsSubtitle": "WkV7qa_settingsSubtitle",
			"settingsText": "WkV7qa_settingsText",
			"settingsTitle": "WkV7qa_settingsTitle",
			"side-chat-toast-in": "WkV7qa_side-chat-toast-in",
			"sideChatToast": "WkV7qa_sideChatToast",
			"sideChatToastAction": "WkV7qa_sideChatToastAction",
			"sideChatToastError": "WkV7qa_sideChatToastError",
			"sideChatToastIcon": "WkV7qa_sideChatToastIcon",
			"sideChatToastIconError": "WkV7qa_sideChatToastIconError",
			"sideChatToastIconSuccess": "WkV7qa_sideChatToastIconSuccess",
			"sideChatToastSuccess": "WkV7qa_sideChatToastSuccess",
			"sideChatToastText": "WkV7qa_sideChatToastText",
			"text": "WkV7qa_text",
			"title": "WkV7qa_title"
		};
		//#endregion
		//#region src/client/selection/Ask.tsx
		/** Selection action offering the shipped Quote action plus Ask sidechat. */
		/**
		* Render Quote text and Ask sidechat for one selection.
		* @param props - selection surface, source input actions and injected copy.
		* @returns the two action buttons.
		*/
		function AskSideChatAction({ dismiss, readText, clearSelection, inputActions, quoteLabel, askLabel, canAsk, settings, ask }) {
			const preferences = (0, react.useSyncExternalStore)(settings.subscribe, settings.getSnapshot).values;
			const showAsk = canAsk && preferences.askInSideChat;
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
			if (!showAsk) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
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
		//#region src/client/feedback/notices.ts
		/** Tiny observable store for creation/insertion failures. */
		var SideChatNoticeStore = class {
			current = null;
			serial = 0;
			listeners = /* @__PURE__ */ new Set();
			/** Current notice. */
			getSnapshot = () => this.current;
			/**
			* Subscribe to notice changes.
			* @param listener - change callback.
			* @returns unsubscribe.
			*/
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			/**
			* Show a failure notice.
			* @param text - localized message.
			* @param action - optional inline action.
			* @param tone - optional visual tone.
			* @returns nothing.
			*/
			show(text, action, tone = "neutral") {
				this.current = {
					serial: ++this.serial,
					text,
					...action === void 0 ? {} : { action },
					tone
				};
				for (const listener of [...this.listeners]) listener();
			}
			/** Dismiss the current notice. */
			dismiss() {
				if (this.current === null) return;
				this.current = null;
				for (const listener of [...this.listeners]) listener();
			}
		};
		/** Process-wide notice store for this bundle. */
		const sideChatNotices = new SideChatNoticeStore();
		//#endregion
		//#region official-sidechat.version.json
		var _package = "@deepseek-ai/dsh-client-ui-sidechat";
		var minimumVersion = "0.2.3-alpha.4";
		//#endregion
		//#region src/client/official/state.ts
		/** Availability and in-flight state of the official side-chat plugin. */
		/** Official package that provides the side-chat Remote and tab. */
		const OFFICIAL_PACKAGE = _package;
		/** Lowest official version this bundle supports; update the root JSON file. */
		const OFFICIAL_MIN_VERSION = minimumVersion;
		/** Catalog-less fallback: never lower than the supported minimum. */
		const OFFICIAL_VERSION = OFFICIAL_MIN_VERSION;
		/** Parse the strict `major.minor.patch[-prerelease][+build]` versions the catalog uses. */
		function parseVersion(value) {
			const match = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(value.trim());
			if (match === null) return null;
			return {
				main: [
					Number(match[1]),
					Number(match[2]),
					Number(match[3])
				],
				prerelease: match[4]?.split(".") ?? []
			};
		}
		/** Compare one SemVer prerelease identifier set; `null` means invalid input. */
		function comparePrerelease(left, right) {
			if (left.length === 0 && right.length === 0) return 0;
			if (left.length === 0) return 1;
			if (right.length === 0) return -1;
			for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
				const a = left[index];
				const b = right[index];
				if (a === void 0) return -1;
				if (b === void 0) return 1;
				const numericA = /^\d+$/.test(a);
				const numericB = /^\d+$/.test(b);
				if (numericA && numericB) {
					const difference = Number(a) - Number(b);
					if (difference !== 0) return difference < 0 ? -1 : 1;
				} else if (numericA !== numericB) return numericA ? -1 : 1;
				else if (a !== b) return a < b ? -1 : 1;
			}
			return 0;
		}
		/**
		* Whether an official version meets the root-file minimum. Invalid versions
		* are unsupported rather than silently accepted.
		* @param version - installed or catalog target version.
		* @param minimum - minimum to compare against, defaults to the root JSON file.
		* @returns true when `version >= minimum` by SemVer precedence.
		*/
		function officialVersionAtLeast(version, minimum = OFFICIAL_MIN_VERSION) {
			const left = parseVersion(version);
			const right = parseVersion(minimum);
			if (left === null || right === null) return false;
			for (let index = 0; index < 3; index += 1) {
				const difference = (left.main[index] ?? 0) - (right.main[index] ?? 0);
				if (difference !== 0) return difference > 0;
			}
			const compared = comparePrerelease(left.prerelease, right.prerelease);
			return compared !== null && compared >= 0;
		}
		/** Tiny observable store for the official plugin's availability. */
		var OfficialSideChatStore = class {
			snapshot = {
				status: "unknown",
				error: null
			};
			listeners = /* @__PURE__ */ new Set();
			/** Current snapshot. */
			getSnapshot = () => this.snapshot;
			/**
			* Subscribe to availability changes.
			* @param listener - change callback.
			* @returns unsubscribe.
			*/
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			/** Reset for tests or a fresh connection. */
			reset() {
				this.set({
					status: "unknown",
					error: null
				});
			}
			/** Mark the official Remote available. */
			markAvailable() {
				this.set({
					status: "available",
					error: null
				});
			}
			/** Mark the official plugin absent after the startup wait. */
			markMissing() {
				const status = this.snapshot.status;
				if (status !== "unknown" && status !== "available") return;
				this.set({
					status: "missing",
					error: null
				});
			}
			/** Mark an explicit installation in flight. */
			beginInstall() {
				this.set({
					status: "installing",
					error: null
				});
			}
			/** Mark installation accepted; activation may still be pending. */
			markInstalled() {
				this.set({
					status: "installed",
					error: null
				});
			}
			/** Mark an installation or activation failure. */
			markFailed(error) {
				this.set({
					status: "failed",
					error
				});
			}
			/** Replace the snapshot and notify. */
			set(snapshot) {
				this.snapshot = snapshot;
				for (const listener of [...this.listeners]) listener();
			}
		};
		/** Process-wide official-plugin availability store. */
		const officialSideChat = new OfficialSideChatStore();
		//#endregion
		//#region src/client/official/install.ts
		/** Wait this long for the official client Remote after a successful change. */
		const ACTIVATION_WAIT_MS = 4500;
		/** Throw when a change was accepted as a request but failed to apply. */
		function assertApplied(change, fallback) {
			const { application } = change;
			if (application === "failed" || application === "overridden" || application === "cancelled") throw new Error(change.error?.message ?? fallback);
			return application === "restart-required";
		}
		/** Build a registry spec pinned to the catalog version; preseve local/git specs. */
		function installSpecOf(bundle, version) {
			const raw = bundle?.installTarget?.spec ?? OFFICIAL_PACKAGE;
			if (raw === OFFICIAL_PACKAGE) return `${OFFICIAL_PACKAGE}@${version}`;
			if (raw.startsWith(`${OFFICIAL_PACKAGE}@`)) return raw;
			return raw;
		}
		/**
		* Read the official bundle's install/enable/version state without changing it.
		* @param ctx - Client context carrying the plugin-manager Remote.
		* @returns the current status, including a missing-manager or list error.
		*/
		async function inspectOfficialSideChat(ctx) {
			const read = ctx.get.bind(ctx);
			const active = read("remote.sidechat") !== void 0;
			const manager = read("remote.pluginManager");
			if (manager === void 0) return {
				manager: false,
				installed: false,
				enabled: false,
				active,
				expected: OFFICIAL_VERSION,
				minimum: OFFICIAL_MIN_VERSION,
				inSync: false
			};
			try {
				const listed = await manager.listBundles();
				if (!listed.ok) return {
					manager: true,
					installed: false,
					enabled: false,
					active,
					expected: OFFICIAL_VERSION,
					minimum: OFFICIAL_MIN_VERSION,
					inSync: false,
					error: listed.error.message
				};
				const bundle = listed.value.find((entry) => entry.name === OFFICIAL_PACKAGE);
				const expected = bundle?.installTarget?.version ?? OFFICIAL_VERSION;
				const installed = bundle?.installed === true;
				const version = bundle?.version;
				return {
					manager: true,
					installed,
					enabled: bundle?.enabled === true,
					active,
					...version === void 0 ? {} : { version },
					expected,
					minimum: OFFICIAL_MIN_VERSION,
					inSync: installed && version === expected
				};
			} catch (error) {
				return {
					manager: true,
					installed: false,
					enabled: false,
					active,
					expected: OFFICIAL_VERSION,
					minimum: OFFICIAL_MIN_VERSION,
					inSync: false,
					error: error instanceof Error ? error.message : String(error)
				};
			}
		}
		/**
		* Install or enable the official side-chat bundle after the user clicks the
		* fallback card. Never runs during activation.
		* @param ctx - Client context carrying the plugin-manager Remote.
		* @param t - bundle translator for user-visible copy.
		* @param options - `force` also installs when a namespace is already active.
		* @returns completion of the installation/activation attempt.
		*/
		async function installOfficialSideChat(ctx, t, options = {}) {
			const read = ctx.get.bind(ctx);
			if (!options.force && read("remote.sidechat") !== void 0) {
				officialSideChat.markAvailable();
				return;
			}
			const manager = read("remote.pluginManager");
			if (manager === void 0) {
				officialSideChat.markFailed(t("installUnavailable"));
				sideChatNotices.show(t("installUnavailable"), void 0, "error");
				return;
			}
			sideChatNotices.dismiss();
			officialSideChat.beginInstall();
			try {
				const listed = await manager.listBundles();
				if (!listed.ok) throw new Error(listed.error.message);
				const bundle = listed.value.find((entry) => entry.name === OFFICIAL_PACKAGE);
				const expected = bundle?.installTarget?.version ?? OFFICIAL_VERSION;
				if (!officialVersionAtLeast(expected)) {
					const message = `${t("installBelowMinimum")} (>= ${OFFICIAL_MIN_VERSION})`;
					officialSideChat.markFailed(message);
					sideChatNotices.show(message, void 0, "error");
					return;
				}
				const versionMismatch = bundle?.installed === true && bundle.version !== void 0 && bundle.version !== expected;
				let message;
				let restart = false;
				if (bundle?.installed !== true || versionMismatch) {
					const spec = installSpecOf(bundle, expected);
					const result = await manager.installBundle(spec, {
						expected: {
							name: OFFICIAL_PACKAGE,
							version: expected
						},
						enabled: true
					});
					if (!result.ok) throw new Error(result.error.message);
					restart = assertApplied(result.value, t("installFailed"));
					message = restart ? t("installRestart") : t("installSuccess");
				} else {
					const enabled = await manager.setBundleEnabled(OFFICIAL_PACKAGE, true);
					if (!enabled.ok) throw new Error(enabled.error.message);
					restart = assertApplied(enabled.value, t("installFailed"));
					message = bundle.enabled ? t("installAlreadyEnabled") : restart ? t("installRestart") : t("installSuccess");
				}
				officialSideChat.markInstalled();
				sideChatNotices.show(message, void 0, restart ? "neutral" : "success");
				globalThis.setTimeout(() => {
					if (officialSideChat.getSnapshot().status !== "installed") return;
					officialSideChat.markFailed(t("installActivationTimeout"));
					sideChatNotices.show(t("installActivationTimeout"), void 0, "error");
				}, ACTIVATION_WAIT_MS);
				return;
			} catch (error) {
				const message = error instanceof Error ? error.message : String(error);
				officialSideChat.markFailed(message);
				sideChatNotices.show(t("installFailed"), void 0, "error");
				ctx.logger?.warn(`side-chat: official plugin installation failed (${message})`);
			}
		}
		//#endregion
		//#region src/client/settings/SettingsPage.tsx
		/** Side chat preferences embedded in General → Interaction. */
		/**
		* Render the side-chat interaction preferences and the reset action.
		* @param props - settings mirror and localized copy.
		* @returns the rows appended to the Interaction group.
		*/
		function SideChatSettingsPage({ store, copy }) {
			const snapshot = (0, react.useSyncExternalStore)(store.subscribe, store.getSnapshot);
			const writable = snapshot.status === "ready";
			const toggle = (key, value) => {
				store.setPreference(key, value);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: guide_module_css_default.generalSettings,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingRow, {
						checked: snapshot.values.askInSideChat,
						disabled: !writable,
						label: copy.askEnabled,
						hint: copy.askHint,
						onChange: (value) => {
							toggle("askInSideChat", value);
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingRow, {
						checked: snapshot.values.reuseActiveSideChat,
						disabled: !writable,
						label: copy.reuseActive,
						hint: copy.reuseHint,
						onChange: (value) => {
							toggle("reuseActiveSideChat", value);
						}
					}),
					snapshot.status === "unavailable" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: guide_module_css_default.settingsNotice,
						children: copy.unavailable
					}),
					snapshot.error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: guide_module_css_default.settingsError,
						role: "alert",
						children: [
							copy.saveFailed,
							": ",
							snapshot.error
						]
					})
				]
			});
		}
		/** One labelled checkbox row. */
		function SettingRow({ checked, disabled, label, hint, onChange }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: guide_module_css_default.generalRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: guide_module_css_default.settingsText,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.settingsLabel,
						children: label
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.settingsHint,
						children: hint
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
					checked,
					disabled,
					label,
					onChange
				})]
			});
		}
		//#endregion
		//#region src/client/official/Panel.tsx
		/** Plugins-page installation/version panel for the official side-chat plugin. */
		/** Status text for one official-plugin state. */
		function statusText(status, t) {
			if (!status.installed) return t("officialStatusNotInstalled");
			if (status.version !== void 0 && !officialVersionAtLeast(status.version)) return t("officialStatusBelowMinimum");
			if (!status.enabled) return t("officialStatusDisabled");
			if (!status.inSync) return t("officialStatusMismatch");
			if (!status.active) return t("officialStatusPending");
			return t("officialStatusRunning");
		}
		/** Action label for the one stateful change the panel can perform. */
		function actionText(status, t) {
			if (!status.installed) return t("officialActionInstall");
			if (!status.enabled) return t("officialActionEnable");
			if (!status.inSync) return t("officialActionUpdate");
			if (!status.active) return t("officialActionActivate");
			return t("officialStatusRunning");
		}
		/**
		* Render the official plugin's version/install state on the bundle page.
		* @param props - requested view, root context and translator.
		* @returns the panel, or null for the unused summary view.
		*/
		function OfficialSideChatPanel({ view, ctx, t }) {
			const [status, setStatus] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const [checking, setChecking] = (0, react.useState)(false);
			const [checkResult, setCheckResult] = (0, react.useState)(null);
			const [error, setError] = (0, react.useState)(null);
			const refresh = (0, react.useCallback)(async () => {
				try {
					const next = await inspectOfficialSideChat(ctx);
					setStatus(next);
					const managerError = next.manager ? next.error : null;
					setError(managerError ?? null);
					if (!next.manager) return {
						ok: false,
						error: t("officialManagerUnavailable")
					};
					if (next.error !== void 0) return {
						ok: false,
						error: next.error
					};
					return {
						ok: true,
						status: next
					};
				} catch (cause) {
					const message = cause instanceof Error ? cause.message : String(cause);
					setError(message);
					return {
						ok: false,
						error: message
					};
				}
			}, [ctx, t]);
			(0, react.useEffect)(() => {
				let disposed = false;
				const run = () => {
					if (!disposed) refresh();
				};
				run();
				let off = () => {};
				try {
					off = ctx.remote.$on("plugin-manager/changed", run);
				} catch {}
				const poll = window.setInterval(run, 5e3);
				return () => {
					disposed = true;
					off();
					window.clearInterval(poll);
				};
			}, [ctx, refresh]);
			if (view === "summary") return null;
			const unavailable = status?.manager === false || error !== null;
			const settled = status !== null && status.active && status.enabled && status.inSync;
			const targetSupported = status === null || officialVersionAtLeast(status.expected);
			const label = status === null ? t("officialChecking") : unavailable ? t("officialManagerUnavailable") : targetSupported ? actionText(status, t) : t("officialStatusTargetBelowMinimum");
			const disabled = busy || status === null || unavailable || settled || !targetSupported;
			const runCheck = async () => {
				setChecking(true);
				setCheckResult(null);
				try {
					const result = await refresh();
					if (result.ok && result.status !== void 0) {
						setCheckResult("success");
						sideChatNotices.show(`${t("officialCheckedSuccess")}: ${statusText(result.status, t)}`, void 0, "success");
					} else {
						setCheckResult("error");
						sideChatNotices.show(`${t("officialCheckedFailed")}: ${result.error ?? t("officialCheckedUnknownError")}`, void 0, "error");
					}
				} finally {
					setChecking(false);
				}
			};
			const runAction = async () => {
				setBusy(true);
				setError(null);
				try {
					await installOfficialSideChat(ctx, t, { force: true });
					await refresh();
				} catch (cause) {
					setError(cause instanceof Error ? cause.message : String(cause));
				} finally {
					setBusy(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: guide_module_css_default.officialPanel,
				"aria-label": t("officialPanelTitle"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: guide_module_css_default.officialHeader,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: [t("officialPanelTitle"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: guide_module_css_default.officialPackage,
						children: OFFICIAL_PACKAGE
					})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("officialPanelHint") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: guide_module_css_default.officialCheckArea,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							size: "sm",
							variant: "outline",
							disabled: checking,
							onClick: () => {
								runCheck();
							},
							children: checking ? t("officialChecking") : t("officialActionRefresh")
						}), checkResult === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: checkResult === "success" ? guide_module_css_default.officialCheckSuccess : guide_module_css_default.officialCheckError,
							role: "status",
							"aria-live": "polite",
							children: [checkResult === "success" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCheckCircleOutlineRegular, {
								size: 13,
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconWarningOutlineRegular, {
								size: 13,
								"aria-hidden": true
							}), checkResult === "success" ? t("officialCheckedSuccess") : t("officialCheckedFailed")]
						})]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: guide_module_css_default.officialCard,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: guide_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: guide_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: guide_module_css_default.officialLabel,
									children: t("officialExpectedVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: guide_module_css_default.officialValue,
								children: status?.expected ?? "…"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: guide_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: guide_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: guide_module_css_default.officialLabel,
									children: t("officialMinimumVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: guide_module_css_default.officialValue,
								children: OFFICIAL_MIN_VERSION
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: guide_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: guide_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: guide_module_css_default.officialLabel,
									children: t("officialInstalledVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: guide_module_css_default.officialValue,
								children: status?.version ?? (status?.installed === false ? t("officialStatusNotInstalled") : "…")
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: guide_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: guide_module_css_default.officialRowMain,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: guide_module_css_default.officialLabel,
									children: t("officialStatus")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: settled ? guide_module_css_default.officialStateOn : guide_module_css_default.officialState,
									children: status === null ? t("officialChecking") : statusText(status, t)
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								size: "sm",
								variant: settled || unavailable ? "outline" : "primary",
								disabled,
								onClick: () => {
									runAction();
								},
								children: busy ? t("installInstalling") : label
							})]
						}),
						error === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: guide_module_css_default.officialError,
							role: "alert",
							children: error
						}),
						status?.error === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: guide_module_css_default.officialError,
							role: "alert",
							children: status.error
						})
					]
				})]
			});
		}
		//#endregion
		//#region src/client/feedback/Toast.tsx
		/** Failure toast for side-chat creation and quote insertion. */
		/**
		* Render the latest notice and dismiss it after a short timeout.
		* @returns the toast, or null when there is no notice.
		*/
		function SideChatToast() {
			const notice = (0, react.useSyncExternalStore)(sideChatNotices.subscribe, sideChatNotices.getSnapshot);
			(0, react.useEffect)(() => {
				if (notice === null) return;
				const timer = window.setTimeout(() => {
					sideChatNotices.dismiss();
				}, notice.action === void 0 ? 4200 : 9e3);
				return () => {
					window.clearTimeout(timer);
				};
			}, [notice]);
			if (notice === null) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `${guide_module_css_default.sideChatToast} ${notice.tone === "success" ? guide_module_css_default.sideChatToastSuccess : notice.tone === "error" ? guide_module_css_default.sideChatToastError : ""}`,
				role: notice.tone === "error" ? "alert" : "status",
				"aria-live": "polite",
				children: [
					notice.tone === "success" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `${guide_module_css_default.sideChatToastIcon} ${guide_module_css_default.sideChatToastIconSuccess}`,
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCheckCircleOutlineRegular, { size: 16 })
					}),
					notice.tone === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `${guide_module_css_default.sideChatToastIcon} ${guide_module_css_default.sideChatToastIconError}`,
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconWarningOutlineRegular, { size: 16 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.sideChatToastText,
						children: notice.text
					}),
					notice.action === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: guide_module_css_default.sideChatToastAction,
						onClick: () => {
							notice.action?.onClick();
						},
						children: notice.action.label
					})
				]
			}, notice.serial);
		}
		//#endregion
		//#region src/client/feedback/failures.ts
		/** User-facing mapping for side-chat creation failures. */
		/** Map one thrown creation error to a concise localized message. */
		function sideChatFailureText(error, t) {
			const message = error instanceof Error ? error.message : String(error);
			if (message.includes("session/fork-unavailable")) return t("forkUnavailable");
			if (message.includes("gateway/bad-request")) return t("forkBadSource");
			if (message.includes("session/workspace-attach-failed")) return t("workspaceAttachFailed");
			if (message.includes("session/not-found")) return t("sourceNotFound");
			if (message.includes("official side conversation plugin is not active")) return t("officialInactive");
			const detail = message.replace(/^side chat:\s*/u, "").slice(0, 180);
			return `${t("createFailed")} (${detail})`;
		}
		//#endregion
		//#region src/client/settings/store.ts
		/** Whether a value is a plain record. */
		function isRecord(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		/** Read persisted ordinals from one Host value object. */
		function parseOrdinals(value) {
			if (!isRecord(value)) return {};
			const ordinals = {};
			for (const [source, entries] of Object.entries(value)) {
				if (!isRecord(entries)) continue;
				const numbers = {};
				for (const [child, raw] of Object.entries(entries)) if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) numbers[child] = raw;
				if (Object.keys(numbers).length > 0) ordinals[source] = numbers;
			}
			return ordinals;
		}
		/** Merge the Host value object onto defaults. */
		function parseValues(value) {
			const record = isRecord(value) ? value : {};
			return {
				askInSideChat: typeof record.askInSideChat === "boolean" ? record.askInSideChat : DEFAULT_SETTINGS.askInSideChat,
				reuseActiveSideChat: typeof record.reuseActiveSideChat === "boolean" ? record.reuseActiveSideChat : DEFAULT_SETTINGS.reuseActiveSideChat
			};
		}
		/** Browser settings store; writes are optimistic and serialized through the Remote. */
		var SideChatSettingsStore = class {
			remote;
			namespace = SETTINGS_NAMESPACE;
			attached = false;
			reading;
			writing = Promise.resolve();
			snapshot = {
				status: "loading",
				values: { ...DEFAULT_SETTINGS },
				ordinals: {},
				revision: void 0,
				error: null
			};
			listeners = /* @__PURE__ */ new Set();
			/** Whether the Host settings Remote is attached. */
			get isAttached() {
				return this.attached;
			}
			/** Current immutable snapshot. */
			getSnapshot = () => this.snapshot;
			/**
			* Subscribe to snapshot changes.
			* @param listener - change callback.
			* @returns unsubscribe.
			*/
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			/** Read one source Session's known ordinals. */
			ordinalsFor(sourceId) {
				return this.snapshot.ordinals[sourceId] ?? {};
			}
			/**
			* Attach the generated settings Remote and start the initial read.
			* @param remote - `ctx.remote.settings`, or undefined when the namespace is absent.
			* @returns nothing.
			*/
			attach(remote) {
				if (this.attached) return;
				this.attached = true;
				this.remote = remote;
				this.load();
			}
			/** Re-read the Host document. */
			load() {
				if (this.reading !== void 0) return this.reading;
				const remote = this.remote;
				if (remote === void 0) {
					this.patch({
						status: "unavailable",
						error: null
					});
					return Promise.resolve();
				}
				this.patch({
					status: "loading",
					error: null
				});
				this.reading = this.read(remote).finally(() => {
					this.reading = void 0;
				});
				return this.reading;
			}
			/**
			* Update one browser preference; persists to the Host document.
			* @param key - preference name.
			* @param value - next value.
			* @returns nothing.
			*/
			setPreference(key, value) {
				const values = {
					...this.snapshot.values,
					[key]: value
				};
				this.patch({ values });
				this.enqueue([{
					op: "set",
					path: [key],
					value
				}]);
			}
			/**
			* Persist the whole ordinal map of one source.
			* @param sourceId - source Session identity.
			* @param ordinals - child Session id → ordinal.
			* @returns nothing.
			*/
			setSourceOrdinals(sourceId, ordinals) {
				const next = { ...this.snapshot.ordinals };
				if (Object.keys(ordinals).length === 0) delete next[sourceId];
				else next[sourceId] = { ...ordinals };
				this.patch({ ordinals: next });
				this.enqueue([{
					op: "set",
					path: ["ordinals", sourceId],
					value: { ...ordinals }
				}]);
			}
			/**
			* Persist one child ordinal without rewriting sibling sources.
			* @param sourceId - source Session identity.
			* @param childId - child Session identity.
			* @param ordinal - assigned one-based ordinal.
			* @returns nothing.
			*/
			setOrdinal(sourceId, childId, ordinal) {
				const entries = {
					...this.ordinalsFor(sourceId),
					[childId]: ordinal
				};
				this.setSourceOrdinals(sourceId, entries);
			}
			/** Read the Host namespace and project its values. */
			async read(remote) {
				try {
					const response = await remote.describe();
					if (!response.ok) {
						this.patch({
							status: "error",
							error: response.error.message
						});
						return;
					}
					const view = response.value.namespaces.find((entry) => entry.ns === "mono-kit-side-chat-extras") ?? response.value.namespaces.find((entry) => isRecord(entry.value) && ("askInSideChat" in entry.value || "ordinals" in entry.value));
					if (view === void 0) {
						this.patch({
							status: "unavailable",
							error: null
						});
						return;
					}
					this.accept(view);
				} catch (error) {
					this.patch({
						status: "error",
						error: error instanceof Error ? error.message : String(error)
					});
				}
			}
			/** Apply one Host view to the mirror. */
			accept(view) {
				this.namespace = view.ns;
				this.snapshot = {
					status: "ready",
					values: parseValues(view.value),
					ordinals: parseOrdinals(isRecord(view.value) ? view.value.ordinals : void 0),
					revision: view.revision,
					error: null
				};
				this.notify();
			}
			/** Queue one serialized mutation. */
			enqueue(ops) {
				const remote = this.remote;
				if (remote === void 0) return;
				this.writing = this.writing.then(async () => {
					try {
						const response = await remote.mutate(this.namespace, ops, this.snapshot.revision);
						if (!response.ok) {
							this.patch({ error: response.error.message });
							await this.load();
							return;
						}
						this.accept(response.value);
					} catch (error) {
						this.patch({ error: error instanceof Error ? error.message : String(error) });
					}
				});
			}
			/** Replace the snapshot fields and notify. */
			patch(patch) {
				this.snapshot = {
					...this.snapshot,
					...patch
				};
				this.notify();
			}
			/** Notify subscribers. */
			notify() {
				for (const listener of [...this.listeners]) listener();
			}
		};
		/** Process-wide settings mirror shared by the settings page, Ask and numbering. */
		const sideChatSettings = new SideChatSettingsStore();
		//#endregion
		//#region src/client/guide/icon.tsx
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
		//#region src/client/guide/Guide.tsx
		/** Start-page card that starts one side conversation. */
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
		function SideChatGuide({ title, description, kind, open, canStart, shortcutKeys, installCopy }) {
			const official = (0, react.useSyncExternalStore)(officialSideChat.subscribe, officialSideChat.getSnapshot);
			const available = official.status === "available";
			if (available && !canStart) return null;
			const busy = official.status === "installing" || official.status === "installed";
			const fallbackText = official.status === "installing" ? installCopy.installing : official.status === "installed" ? installCopy.activating : official.status === "failed" ? official.error ?? installCopy.failed : installCopy.hint;
			const shownDescription = available ? description : fallbackText;
			const action = official.status === "installing" ? installCopy.installing : official.status === "installed" ? installCopy.activating : installCopy.action;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: guide_module_css_default.entry,
				"data-sidebar-right-guide-entry": kind,
				disabled: busy,
				"aria-label": shownDescription === void 0 ? title : `${title} ${shownDescription}`,
				onClick: open,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.icon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SideChatIcon, { size: shownDescription === void 0 ? 22 : 26 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: guide_module_css_default.text,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: guide_module_css_default.title,
							children: title
						}), shownDescription === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: guide_module_css_default.description,
							children: shownDescription
						})]
					}),
					available ? shortcutKeys === void 0 || shortcutKeys.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutHint, { keys: shortcutKeys }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: guide_module_css_default.installAction,
						children: action
					})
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
		//#region src/client/sidechat/title.ts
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
		//#region src/client/sidechat/create.ts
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
		/** Read the source's ordinal ledger, preferring the Host-backed settings mirror. */
		function readOrdinalLedger(host, sourceId) {
			if (sideChatSettings.isAttached) return new Map(Object.entries(sideChatSettings.ordinalsFor(sourceId)));
			return new Map(ordinalLedger(host, sourceId));
		}
		/** Persist the pruned ordinal ledger for one source. */
		function persistOrdinalLedger(host, sourceId, ordinals) {
			if (sideChatSettings.isAttached) {
				sideChatSettings.setSourceOrdinals(sourceId, Object.fromEntries(ordinals));
				return;
			}
			const ledger = ordinalLedger(host, sourceId);
			ledger.clear();
			for (const [id, value] of ordinals) ledger.set(id, value);
		}
		/** Persist one newly assigned child ordinal. */
		function persistOrdinal(host, sourceId, childId, ordinal) {
			if (sideChatSettings.isAttached) {
				sideChatSettings.setOrdinal(sourceId, childId, ordinal);
				return;
			}
			ordinalLedger(host, sourceId).set(childId, ordinal);
		}
		/**
		* Reconcile open-tab ordinals and reserve the next free one.
		* @param host - host context with the right-Sidebar navigation.
		* @param sourceId - source Session identity.
		* @returns the reserved ordinal and its default title.
		*/
		function planDefaultTitle(host, sourceId) {
			const ledger = readOrdinalLedger(host, sourceId);
			const byId = host.sessions.list.getSnapshot().byId;
			const ordinals = reconcileSideChatOrdinals(openSideChatIds(host, sourceId), ledger, (id) => {
				const summary = byId[id];
				return summary?.title ?? summary?.displayTitle ?? assignedTitles.get(id);
			});
			persistOrdinalLedger(host, sourceId, ordinals);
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
			persistOrdinal(host, sourceId, childId, ordinal);
			const session = sessionRemoteOf(host);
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
		* Resolve one Remote namespace without a direct `ctx.remote.*` property access,
		* which Cordis rejects on a context that did not declare that namespace.
		*/
		function remoteNamespace(host, name) {
			const service = host.getService?.(name);
			if (service !== void 0) return service;
		}
		/** The sidechat Remote from the inject-free lookup or the unit-test face. */
		function sideChatRemoteOf(host) {
			return remoteNamespace(host, "remote.sidechat") ?? host.remote?.sidechat;
		}
		/** The session Remote from the inject-free lookup or the unit-test face. */
		function sessionRemoteOf(host) {
			return remoteNamespace(host, "remote.session") ?? host.remote?.session;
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
				const remote = sideChatRemoteOf(host);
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
		//#region src/client/sidechat/shortcut.ts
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
		/** Build the creation host from the root Client context without inject-bound property reads. */
		function creationHost(ctx) {
			return {
				getService: ctx.get.bind(ctx),
				sessions: ctx.sessions,
				sidebarRight: ctx.sidebarRight,
				logger: ctx.logger
			};
		}
		/**
		* Open one side conversation for a mounted Session and report local failures.
		* @param ctx - Client context with the Remote, sessions and Sidebar services.
		* @param sessionId - source Session identity.
		* @param t - bundle translator for the warning text.
		* @returns nothing; creation settles in the background.
		*/
		function startSideChat(ctx, sessionId, t) {
			openNewSideChat(creationHost(ctx), sessionId).catch((error) => {
				ctx.logger?.warn(`side-chat: ${t("openFailed")} (${String(error)})`);
				sideChatNotices.show(sideChatFailureText(error, t), void 0, "error");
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
			const preferences = sideChatSettings.getSnapshot().values;
			if (!preferences.askInSideChat) return;
			try {
				if (!await insertSideChatQuote(ctx, (preferences.reuseActiveSideChat ? activeSideChatId(ctx) : void 0) ?? await openNewSideChat(creationHost(ctx), sourceId), text)) {
					ctx.logger?.warn("side-chat: could not insert the quote into the side chat");
					sideChatNotices.show(ctx.locale.bind(NS)("askFailed"), void 0, "error");
				}
			} catch (error) {
				ctx.logger?.warn(`side-chat: ${String(error)}`);
				sideChatNotices.show(sideChatFailureText(error, ctx.locale.bind(NS)), void 0, "error");
			}
		}
		/**
		* Build the localized copy shared by the General Interaction row and the
		* Plugins-page row configuration.
		* @param t - bundle translator.
		* @returns copy for both settings surfaces.
		*/
		function settingsCopy(t) {
			return {
				askEnabled: t("askEnabled"),
				askHint: t("askHint"),
				reuseActive: t("reuseActive"),
				reuseHint: t("reuseActiveHint"),
				unavailable: t("settingsUnavailable"),
				saveFailed: t("saveFailed")
			};
		}
		/**
		* Register the shell contributions that must render even when the official
		* side-chat plugin is absent: the Start-page card, settings item and toast.
		* @param ctx - Client root with the Sidebar, slots, locale and settings Remote.
		*/
		function mountSideChatShell(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.slots.inject("settings.general.group.interaction.item", () => ctx.slots.register({
				name: "settings.general.group.interaction.item",
				id: SETTINGS_NAMESPACE,
				order: 100,
				label: () => t("settingsTitle"),
				inject: () => ({
					store: sideChatSettings,
					copy: settingsCopy(t)
				})
			}, SideChatSettingsPage)), "side-chat: General interaction settings");
			ctx.effect(() => ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
				name: "plugins.bundle.config",
				key: PLUGIN_ID,
				inject: () => ({
					ctx,
					t
				})
			}, OfficialSideChatPanel)), "side-chat: official plugin status panel");
			ctx.effect(() => ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: `${SETTINGS_NAMESPACE}.toast`
			}, SideChatToast)), "side-chat: failure toast");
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
						if (ctx.get.bind(ctx)("remote.sidechat") !== void 0) startSideChat(ctx, sessionId, t);
						else installOfficialSideChat(ctx, t);
					},
					shortcutKeys: shortcutKeysForPlatform(ctx.shortcuts.platform),
					canStart: (() => {
						const row = ctx.sessions.list.getSnapshot().byId[sessionId];
						return row !== void 0 && !row.blank && row.origin !== "subagent" && row.origin !== "side";
					})(),
					installCopy: {
						hint: t("installHint"),
						action: t("installAction"),
						installing: t("installInstalling"),
						activating: t("installActivating"),
						failed: t("installFailed")
					}
				})
			}, SideChatGuide)), "side-chat: Start-page card");
		}
		/**
		* Register the official-plugin-dependent contributions: Ask sidechat and the
		* fixed shortcut. Called only once `remote.sidechat` and `remote.session` exist.
		* @param ctx - Client scope that owns the official plugin's Remote.
		*/
		function mountSideChatOfficialFeatures(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.uiConversation.interactions.register({
				id: "sidechat.ask",
				onInteraction(request) {
					if (request.trigger !== "selection" || request.readText() === null) return;
					if (!sideChatSettings.getSnapshot().values.askInSideChat) return;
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
						settings: sideChatSettings,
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
			"conversation",
			"remote.settings"
		];
		/** Session marker so the proactive install banner appears at most once. */
		const INSTALL_PROMPT_KEY = "side-chat-extras:official-install-prompt";
		/**
		* Show a one-time top banner with the install action while the official plugin
		* is missing. The Start page card remains the discoverable entry.
		* @param ctx - Client root carrying the plugin-manager Remote.
		* @param t - bundle translator.
		* @returns nothing.
		*/
		function showInstallPrompt(ctx, t) {
			try {
				if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(INSTALL_PROMPT_KEY) === "1") return;
				sessionStorage?.setItem(INSTALL_PROMPT_KEY, "1");
			} catch {}
			sideChatNotices.show(t("installHint"), {
				label: t("installAction"),
				onClick: () => {
					installOfficialSideChat(ctx, t);
				}
			});
		}
		/**
		* Register the bundle's copy, then mount its UI once the official side
		* conversation plugin provides `remote.sidechat`. A profile without that
		* plugin keeps this bundle loaded but inert.
		* @param ctx - Client root.
		* @returns the disposer for every registration.
		*/
		async function apply(ctx) {
			for (const [locale, dictionary] of Object.entries(dictionaries)) ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`);
			sideChatSettings.attach(ctx.remote.settings);
			await sideChatSettings.load();
			const t = ctx.locale.bind(NS);
			mountSideChatShell(ctx);
			const read = ctx.get.bind(ctx);
			let disposed = false;
			const syncAvailability = () => {
				if (disposed) return;
				if (read("remote.sidechat") !== void 0) {
					if (officialSideChat.getSnapshot().status !== "available") officialSideChat.markAvailable();
					return;
				}
				if (officialSideChat.getSnapshot().status === "available") officialSideChat.markMissing();
			};
			const syncAvailabilitySoon = () => {
				syncAvailability();
				setTimeout(syncAvailability, 250);
				setTimeout(syncAvailability, 1500);
			};
			ctx.effect(() => {
				try {
					return ctx.remote.$on("plugin-manager/changed", syncAvailabilitySoon);
				} catch (error) {
					ctx.logger?.warn(`side-chat: plugin-manager event subscription failed (${String(error)})`);
					return () => {};
				}
			}, "side-chat: plugin manager availability events");
			const missingTimer = setTimeout(() => {
				officialSideChat.markMissing();
				if (read("remote.sidechat") === void 0) showInstallPrompt(ctx, t);
			}, 1500);
			const availabilityPoll = setInterval(syncAvailability, 5e3);
			const official = ctx.inject(["remote.sidechat", "remote.session"], (scope) => {
				clearTimeout(missingTimer);
				officialSideChat.markAvailable();
				mountSideChatOfficialFeatures(scope);
			});
			Promise.resolve(official).catch((error) => {
				ctx.logger?.warn(`side-chat: official feature mount failed (${String(error)})`);
			});
			return async () => {
				disposed = true;
				clearTimeout(missingTimer);
				clearInterval(availabilityPoll);
				await official.dispose();
			};
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	},
	meta: () => ({ stylesheets: { "src/client/guide.module.css": { text: () => ".WkV7qa_entry{box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsl-guide-entry-radius);background:var(--dsw-alias-bg-layer-1);width:100%;min-height:56px;color:inherit;font:inherit;text-align:left;cursor:pointer;align-items:center;gap:14px;padding:14px 20px;display:flex;position:relative;overflow:hidden}@media (hover:hover){.WkV7qa_entry:hover{background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1))}}.WkV7qa_entry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,currentColor);outline-offset:-2px}.WkV7qa_icon{width:26px;height:26px;color:var(--dsw-alias-label-secondary);flex:none;justify-content:center;align-items:center;display:flex;position:relative}.WkV7qa_text{flex-direction:column;flex:1;gap:3px;min-width:0;display:flex;position:relative}.WkV7qa_title{color:var(--dsw-alias-label-primary);white-space:nowrap;text-overflow:ellipsis;font-size:14px;line-height:1.4;overflow:hidden}.WkV7qa_description{color:var(--dsw-alias-label-tertiary);white-space:nowrap;text-overflow:ellipsis;font-size:11px;line-height:1.4;overflow:hidden}.WkV7qa_keys{color:var(--dsw-alias-label-tertiary);white-space:nowrap;flex:none;align-items:center;gap:3px;font-size:12px;line-height:16px;display:inline-flex}.WkV7qa_key{box-sizing:border-box;font:inherit;justify-content:center;align-items:center;display:inline-flex}.WkV7qa_separator{font:inherit}[data-sidebar-right-session] [data-dockkit-tab],[data-dockkit-strip-tabs] [data-dockkit-tab]{min-width:136px}.WkV7qa_selectionActions{corner-shape:round;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);height:36px;box-shadow:var(--dsw-elevation-panel);border:none;border-radius:999px;align-items:center;padding:0 4px;display:inline-flex}.WkV7qa_selectionAction{height:28px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;background:0 0;border:none;border-radius:999px;padding:0 10px}.WkV7qa_selectionAction:disabled{cursor:default;opacity:.55}.WkV7qa_selectionAction:focus-visible{background:var(--dsw-alias-button-floating-hover)}@media (hover:hover){.WkV7qa_selectionAction:hover:not(:disabled){background:var(--dsw-alias-button-floating-hover)}}.WkV7qa_selectionDivider{background:var(--dsw-alias-border-l3);flex:none;width:.5px;height:16px;margin:0 2px}.WkV7qa_quoteOnlyAction{corner-shape:round;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;border:none;border-radius:999px;padding:5px 10px}.WkV7qa_quoteOnlyAction:focus-visible{background:var(--dsw-alias-button-floating-hover)}@media (hover:hover){.WkV7qa_quoteOnlyAction:hover{background:var(--dsw-alias-button-floating-hover)}}.WkV7qa_settingsPage{width:100%;min-width:0;max-width:720px;color:var(--dsw-alias-label-primary);flex-direction:column;gap:16px;display:flex}.WkV7qa_settingsHeader{flex-direction:column;gap:6px;display:flex}.WkV7qa_settingsTitle{margin:0;font-size:16px;font-weight:500;line-height:24px}.WkV7qa_settingsSubtitle{margin:0;font-size:14px;font-weight:500;line-height:22px}.WkV7qa_settingsIntro{color:var(--dsw-alias-label-tertiary);margin:0;font-size:14px;line-height:22px}.WkV7qa_settingsCard{box-sizing:border-box;border:.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill);flex-direction:column;gap:14px;padding:16px;display:flex}.WkV7qa_settingsRow{cursor:pointer;align-items:flex-start;gap:10px;display:flex}.WkV7qa_settingsCheckbox{width:16px;height:16px;accent-color:var(--dsw-alias-brand-primary-new-colorprimary-new-color);flex:none;margin:3px 0 0}.WkV7qa_settingsText{flex-direction:column;gap:2px;min-width:0;display:flex}.WkV7qa_settingsLabel{color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}.WkV7qa_settingsHint{color:var(--dsw-alias-label-tertiary);margin:0;font-size:13px;line-height:20px}.WkV7qa_settingsActions{justify-content:flex-end;gap:8px;display:flex}.WkV7qa_settingsButton{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-l1);height:28px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;padding:0 12px}.WkV7qa_settingsButton:disabled{cursor:default;opacity:.55}.WkV7qa_settingsButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.WkV7qa_settingsNotice,.WkV7qa_settingsError{margin:0;font-size:13px;line-height:20px}.WkV7qa_settingsNotice{color:var(--dsw-alias-label-tertiary)}.WkV7qa_settingsError{color:var(--dsw-alias-label-danger,#e5484d)}.WkV7qa_sideChatToast{z-index:1100;pointer-events:none;border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-toast-bg);width:max-content;max-width:min(640px,100vw - 48px);color:var(--dsw-alias-toast-label);box-shadow:var(--dsw-shadow-lv3);align-items:center;gap:10px;padding:12px 16px;font-size:14px;line-height:22px;animation:.16s ease-out WkV7qa_side-chat-toast-in;display:flex;position:fixed;top:40px;left:50%;transform:translate(-50%)}.WkV7qa_sideChatToastText{min-width:0}.WkV7qa_sideChatToastAction{color:var(--dsw-alias-toast-action);font:inherit;cursor:pointer;pointer-events:auto;background:0 0;border:0;flex:none;margin-inline-start:3px;padding:0}.WkV7qa_sideChatToastAction:hover{opacity:.8}@keyframes WkV7qa_side-chat-toast-in{0%{opacity:0;transform:translate(-50%,-6px)}to{opacity:1;transform:translate(-50%)}}@media (prefers-reduced-motion:reduce){.WkV7qa_sideChatToast{animation:none}}.WkV7qa_generalSettings{flex-direction:column;gap:12px;display:flex}.WkV7qa_generalRow{justify-content:space-between;align-items:center;gap:16px;display:flex}.WkV7qa_installAction{color:var(--dsw-alias-brand-primary-new-colorprimary-new-color);white-space:nowrap;flex:none;font-size:13px;line-height:20px}.WkV7qa_entry:disabled .WkV7qa_installAction{color:var(--dsw-alias-label-tertiary)}.WkV7qa_officialPanel{gap:12px;min-width:0;font-size:13px;display:grid}.WkV7qa_officialHeader{justify-content:space-between;align-items:flex-start;gap:16px;display:flex}.WkV7qa_officialPanel h3{margin:0;font-size:14px;font-weight:500}.WkV7qa_officialPanel p{color:var(--dsw-alias-label-secondary);margin:4px 0 0;line-height:1.6}.WkV7qa_officialCard{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);min-width:0}.WkV7qa_officialCard>*+*{border-top:.5px solid var(--dsw-alias-border-l3)}.WkV7qa_officialRow{box-sizing:border-box;flex-wrap:wrap;align-items:center;gap:12px;min-height:64px;padding:16px;display:flex}.WkV7qa_officialRowMain{flex:1;gap:2px;min-width:140px;display:grid}.WkV7qa_officialLabel{color:var(--dsw-alias-label-primary);font-weight:500}.WkV7qa_officialHint,.WkV7qa_officialValue{color:var(--dsw-alias-label-secondary)}.WkV7qa_officialValue{overflow-wrap:anywhere}.WkV7qa_officialState,.WkV7qa_officialStateOn{color:var(--dsw-alias-label-secondary)}.WkV7qa_officialStateOn{color:var(--dsw-alias-state-success-primary)}.WkV7qa_officialError{padding:12px 16px;color:var(--dsw-alias-state-error-primary)!important;margin:0!important}@media (width<=560px){.WkV7qa_officialHeader{flex-direction:column}}.WkV7qa_sideChatToastIcon{flex:none;place-items:center;display:grid}.WkV7qa_sideChatToastIconSuccess{color:var(--dsw-alias-state-success-primary)}.WkV7qa_sideChatToastIconError{color:var(--dsw-alias-state-error-primary)}.WkV7qa_sideChatToastSuccess{box-shadow:var(--dsw-shadow-lv3), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-success-primary) 35%, transparent)}.WkV7qa_sideChatToastError{box-shadow:var(--dsw-shadow-lv3), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent)}.WkV7qa_officialPackage{color:var(--dsw-alias-label-tertiary);margin-left:8px;font-size:11px;font-weight:400}.WkV7qa_officialCheckArea{flex-direction:column;flex:none;align-items:flex-end;gap:6px;display:flex}.WkV7qa_officialCheckSuccess,.WkV7qa_officialCheckError{align-items:center;gap:4px;font-size:12px;line-height:18px;display:inline-flex}.WkV7qa_officialCheckSuccess{color:var(--dsw-alias-state-success-primary)}.WkV7qa_officialCheckError{color:var(--dsw-alias-state-error-primary)}" } } })
});

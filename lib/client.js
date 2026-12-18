window.__ModuleLoader__.load({
	id: "@monozx/dsh-sidechat-enhancements",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** Localized copy for the official-plugin status and install UI. */
		/** Client locale namespace of this bundle. */
		const NS = "sideChatEnhancements";
		/** Dictionaries registered for every built-in locale. */
		const dictionaries = {
			zh: {
				installHint: "需要先安装官方 Side chat 插件",
				installAction: "安装官方插件",
				installInstalling: "正在安装…",
				installSuccess: "官方 Side chat 插件已安装",
				installRestart: "已安装/启用；如未生效请重启 DSH",
				installFailed: "安装官方 Side chat 插件失败",
				installUnavailable: "当前 profile 不支持自动安装，请到 Plugins 安装官方 Side chat 插件",
				installAlreadyEnabled: "已安装并启用；若未生效请重启 DSH",
				installActivationTimeout: "安装/启用已完成，但官方插件未激活；请重启 DSH 后重试",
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
			},
			en: {
				installHint: "The official Side chat plugin is required",
				installAction: "Install official plugin",
				installInstalling: "Installing…",
				installSuccess: "Official Side chat plugin installed",
				installRestart: "Installed/enabled; restart DSH if it does not appear",
				installFailed: "Could not install the official Side chat plugin",
				installUnavailable: "This profile cannot install it automatically; use Plugins to install the official Side chat plugin",
				installAlreadyEnabled: "Installed and enabled; restart DSH if it does not appear",
				installActivationTimeout: "Installed/enabled, but the official plugin did not activate; restart DSH and retry",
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
			},
			ja: {
				installHint: "公式のサイド会話プラグインが必要です",
				installAction: "公式プラグインをインストール",
				installInstalling: "インストール中…",
				installSuccess: "公式のサイド会話プラグインをインストールしました",
				installRestart: "インストール／有効化しました。表示されない場合は DSH を再起動してください",
				installFailed: "公式のサイド会話プラグインをインストールできませんでした",
				installUnavailable: "このプロファイルでは自動インストールできません。Plugins から公式のサイド会話プラグインをインストールしてください",
				installAlreadyEnabled: "インストール済みで有効です。表示されない場合は DSH を再起動してください",
				installActivationTimeout: "インストール／有効化は完了しましたが、公式プラグインが有効になりませんでした。DSH を再起動して再試行してください",
				officialPanelTitle: "公式のサイド会話プラグイン",
				officialPanelHint: "インストール済みのバージョンが現在の DSH ビルドと一致するかを確認し、カタログの対応バージョンをインストールします。",
				officialExpectedVersion: "DSH の対応バージョン",
				officialInstalledVersion: "インストール済みバージョン",
				officialStatus: "ステータス",
				officialStatusNotInstalled: "未インストール",
				officialStatusDisabled: "インストール済み、無効",
				officialStatusMismatch: "バージョン不一致",
				officialStatusPending: "有効、有効化を待機中",
				officialStatusRunning: "実行中",
				officialActionInstall: "対応バージョンをインストール",
				officialActionUpdate: "対応バージョンに更新",
				officialActionEnable: "有効にする",
				officialActionActivate: "再度有効化",
				officialActionRefresh: "再確認",
				officialChecking: "確認中…",
				officialManagerUnavailable: "Plugin Manager が利用できません",
				officialMinimumVersion: "最低サポートバージョン",
				officialStatusBelowMinimum: "インストール済みバージョンが最低要件を下回っています",
				officialStatusTargetBelowMinimum: "ターゲットバージョンが最低要件を下回っているため、インストールできません",
				installBelowMinimum: "公式プラグインのターゲットバージョンが最低要件を下回っているため、インストールできません",
				officialCheckedSuccess: "確認に成功しました",
				officialCheckedFailed: "確認に失敗しました",
				officialCheckedUnknownError: "不明なエラー"
			},
			es: {
				installHint: "Se requiere el plugin oficial de conversaciones laterales",
				installAction: "Instalar el plugin oficial",
				installInstalling: "Instalando…",
				installSuccess: "Plugin oficial de conversaciones laterales instalado",
				installRestart: "Instalado/activado; reinicia DSH si no aparece",
				installFailed: "No se pudo instalar el plugin oficial de conversaciones laterales",
				installUnavailable: "Este perfil no puede instalarlo automáticamente; usa Plugins para instalar el plugin oficial de conversaciones laterales",
				installAlreadyEnabled: "Instalado y activado; reinicia DSH si no aparece",
				installActivationTimeout: "Instalado/activado, pero el plugin oficial no se activó; reinicia DSH e inténtalo de nuevo",
				officialPanelTitle: "Plugin oficial de conversaciones laterales",
				officialPanelHint: "Comprueba si la versión instalada coincide con esta compilación de DSH e instala la versión correspondiente del catálogo.",
				officialExpectedVersion: "Versión correspondiente de DSH",
				officialInstalledVersion: "Versión instalada",
				officialStatus: "Estado",
				officialStatusNotInstalled: "No instalado",
				officialStatusDisabled: "Instalado, desactivado",
				officialStatusMismatch: "Versión no coincidente",
				officialStatusPending: "Activado, esperando activación",
				officialStatusRunning: "En ejecución",
				officialActionInstall: "Instalar versión correspondiente",
				officialActionUpdate: "Actualizar a la versión correspondiente",
				officialActionEnable: "Activar",
				officialActionActivate: "Reactivar",
				officialActionRefresh: "Comprobar de nuevo",
				officialChecking: "Comprobando…",
				officialManagerUnavailable: "Plugin Manager no está disponible",
				officialMinimumVersion: "Versión mínima admitida",
				officialStatusBelowMinimum: "La versión instalada es inferior al mínimo",
				officialStatusTargetBelowMinimum: "La versión de destino es inferior al mínimo; instalación bloqueada",
				installBelowMinimum: "La versión de destino del plugin oficial es inferior a la mínima; instalación bloqueada",
				officialCheckedSuccess: "Comprobación correcta",
				officialCheckedFailed: "Error en la comprobación",
				officialCheckedUnknownError: "error desconocido"
			},
			fr: {
				installHint: "Le plugin officiel des conversations latérales est requis",
				installAction: "Installer le plugin officiel",
				installInstalling: "Installation…",
				installSuccess: "Plugin officiel des conversations latérales installé",
				installRestart: "Installé/activé ; redémarrez DSH s’il n’apparaît pas",
				installFailed: "Impossible d’installer le plugin officiel des conversations latérales",
				installUnavailable: "Ce profil ne peut pas l’installer automatiquement ; utilisez Plugins pour installer le plugin officiel des conversations latérales",
				installAlreadyEnabled: "Installé et activé ; redémarrez DSH s’il n’apparaît pas",
				installActivationTimeout: "Installé/activé, mais le plugin officiel ne s’est pas activé ; redémarrez DSH et réessayez",
				officialPanelTitle: "Plugin officiel des conversations latérales",
				officialPanelHint: "Vérifiez si la version installée correspond à cette version de DSH et installez la version associée du catalogue.",
				officialExpectedVersion: "Version associée à DSH",
				officialInstalledVersion: "Version installée",
				officialStatus: "État",
				officialStatusNotInstalled: "Non installé",
				officialStatusDisabled: "Installé, désactivé",
				officialStatusMismatch: "Version incompatible",
				officialStatusPending: "Activé, en attente d’activation",
				officialStatusRunning: "En cours d’exécution",
				officialActionInstall: "Installer la version associée",
				officialActionUpdate: "Mettre à jour vers la version associée",
				officialActionEnable: "Activer",
				officialActionActivate: "Réactiver",
				officialActionRefresh: "Vérifier à nouveau",
				officialChecking: "Vérification…",
				officialManagerUnavailable: "Plugin Manager est indisponible",
				officialMinimumVersion: "Version minimale prise en charge",
				officialStatusBelowMinimum: "La version installée est inférieure au minimum",
				officialStatusTargetBelowMinimum: "La version cible est inférieure au minimum ; installation bloquée",
				installBelowMinimum: "La version cible du plugin officiel est inférieure au minimum ; installation bloquée",
				officialCheckedSuccess: "Vérification réussie",
				officialCheckedFailed: "Échec de la vérification",
				officialCheckedUnknownError: "erreur inconnue"
			},
			de: {
				installHint: "Das offizielle Seitengespräche-Plugin ist erforderlich",
				installAction: "Offizielles Plugin installieren",
				installInstalling: "Wird installiert…",
				installSuccess: "Offizielles Seitengespräche-Plugin installiert",
				installRestart: "Installiert/aktiviert; starte DSH neu, falls es nicht erscheint",
				installFailed: "Das offizielle Seitengespräche-Plugin konnte nicht installiert werden",
				installUnavailable: "Dieses Profil kann es nicht automatisch installieren; installiere das offizielle Seitengespräche-Plugin über Plugins",
				installAlreadyEnabled: "Installiert und aktiviert; starte DSH neu, falls es nicht erscheint",
				installActivationTimeout: "Installiert/aktiviert, aber das offizielle Plugin wurde nicht aktiv; starte DSH neu und versuche es erneut",
				officialPanelTitle: "Offizielles Seitengespräche-Plugin",
				officialPanelHint: "Prüfe, ob die installierte Version zu diesem DSH-Build passt, und installiere die passende Katalogversion.",
				officialExpectedVersion: "Passende DSH-Version",
				officialInstalledVersion: "Installierte Version",
				officialStatus: "Status",
				officialStatusNotInstalled: "Nicht installiert",
				officialStatusDisabled: "Installiert, deaktiviert",
				officialStatusMismatch: "Versionskonflikt",
				officialStatusPending: "Aktiviert, wartet auf Aktivierung",
				officialStatusRunning: "Wird ausgeführt",
				officialActionInstall: "Passende Version installieren",
				officialActionUpdate: "Auf passende Version aktualisieren",
				officialActionEnable: "Aktivieren",
				officialActionActivate: "Erneut aktivieren",
				officialActionRefresh: "Erneut prüfen",
				officialChecking: "Wird geprüft…",
				officialManagerUnavailable: "Plugin Manager ist nicht verfügbar",
				officialMinimumVersion: "Mindestversion",
				officialStatusBelowMinimum: "Die installierte Version liegt unter der Mindestversion",
				officialStatusTargetBelowMinimum: "Die Zielversion liegt unter der Mindestversion; Installation blockiert",
				installBelowMinimum: "Die Zielversion des offiziellen Plugins liegt unter der Mindestversion; Installation blockiert",
				officialCheckedSuccess: "Prüfung erfolgreich",
				officialCheckedFailed: "Prüfung fehlgeschlagen",
				officialCheckedUnknownError: "unbekannter Fehler"
			},
			ru: {
				installHint: "Требуется официальный плагин боковых разговоров",
				installAction: "Установить официальный плагин",
				installInstalling: "Установка…",
				installSuccess: "Официальный плагин боковых разговоров установлен",
				installRestart: "Установлен/включён; перезапустите DSH, если он не появился",
				installFailed: "Не удалось установить официальный плагин боковых разговоров",
				installUnavailable: "Этот профиль не может установить его автоматически; установите официальный плагин боковых разговоров через Plugins",
				installAlreadyEnabled: "Установлен и включён; перезапустите DSH, если он не появился",
				installActivationTimeout: "Установлен/включён, но официальный плагин не активировался; перезапустите DSH и повторите попытку",
				officialPanelTitle: "Официальный плагин боковых разговоров",
				officialPanelHint: "Проверьте, соответствует ли установленная версия этой сборке DSH, и установите соответствующую версию из каталога.",
				officialExpectedVersion: "Версия, соответствующая DSH",
				officialInstalledVersion: "Установленная версия",
				officialStatus: "Состояние",
				officialStatusNotInstalled: "Не установлен",
				officialStatusDisabled: "Установлен, отключён",
				officialStatusMismatch: "Несовпадение версий",
				officialStatusPending: "Включён, ожидает активации",
				officialStatusRunning: "Работает",
				officialActionInstall: "Установить соответствующую версию",
				officialActionUpdate: "Обновить до соответствующей версии",
				officialActionEnable: "Включить",
				officialActionActivate: "Активировать снова",
				officialActionRefresh: "Проверить снова",
				officialChecking: "Проверка…",
				officialManagerUnavailable: "Plugin Manager недоступен",
				officialMinimumVersion: "Минимальная поддерживаемая версия",
				officialStatusBelowMinimum: "Установленная версия ниже минимальной",
				officialStatusTargetBelowMinimum: "Целевая версия ниже минимальной; установка заблокирована",
				installBelowMinimum: "Целевая версия официального плагина ниже минимальной; установка заблокирована",
				officialCheckedSuccess: "Проверка выполнена",
				officialCheckedFailed: "Ошибка проверки",
				officialCheckedUnknownError: "неизвестная ошибка"
			},
			pt: {
				installHint: "O plugin oficial de conversas laterais é necessário",
				installAction: "Instalar plugin oficial",
				installInstalling: "Instalando…",
				installSuccess: "Plugin oficial de conversas laterais instalado",
				installRestart: "Instalado/ativado; reinicie o DSH se não aparecer",
				installFailed: "Não foi possível instalar o plugin oficial de conversas laterais",
				installUnavailable: "Este perfil não pode instalá-lo automaticamente; use Plugins para instalar o plugin oficial de conversas laterais",
				installAlreadyEnabled: "Instalado e ativado; reinicie o DSH se não aparecer",
				installActivationTimeout: "Instalado/ativado, mas o plugin oficial não foi ativado; reinicie o DSH e tente novamente",
				officialPanelTitle: "Plugin oficial de conversas laterais",
				officialPanelHint: "Verifique se a versão instalada corresponde a esta compilação do DSH e instale a versão correspondente do catálogo.",
				officialExpectedVersion: "Versão correspondente do DSH",
				officialInstalledVersion: "Versão instalada",
				officialStatus: "Status",
				officialStatusNotInstalled: "Não instalado",
				officialStatusDisabled: "Instalado, desativado",
				officialStatusMismatch: "Versão incompatível",
				officialStatusPending: "Ativado, aguardando ativação",
				officialStatusRunning: "Em execução",
				officialActionInstall: "Instalar versão correspondente",
				officialActionUpdate: "Atualizar para a versão correspondente",
				officialActionEnable: "Ativar",
				officialActionActivate: "Reativar",
				officialActionRefresh: "Verificar novamente",
				officialChecking: "Verificando…",
				officialManagerUnavailable: "Plugin Manager indisponível",
				officialMinimumVersion: "Versão mínima suportada",
				officialStatusBelowMinimum: "A versão instalada está abaixo do mínimo",
				officialStatusTargetBelowMinimum: "A versão de destino está abaixo do mínimo; instalação bloqueada",
				installBelowMinimum: "A versão de destino do plugin oficial está abaixo da versão mínima; instalação bloqueada",
				officialCheckedSuccess: "Verificação bem-sucedida",
				officialCheckedFailed: "Falha na verificação",
				officialCheckedUnknownError: "erro desconhecido"
			}
		};
		//#endregion
		//#region src/types.ts
		/** Stable identity of this bundle: Client module id and Plugins-page bundle config key. */
		const PLUGIN_ID = "@monozx/dsh-sidechat-enhancements";
		//#endregion
		//#region src/client/feedback/notices.ts
		/** Tiny observable store for install and official-plugin feedback. */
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
		//#region \0dsh-css-module:/Users/mono/code/dsh-side-chat/src/client/official/panel.module.css.mjs
		var panel_module_css_default = {
			"officialCard": "_LvAQW_officialCard",
			"officialCheckArea": "_LvAQW_officialCheckArea",
			"officialCheckError": "_LvAQW_officialCheckError",
			"officialCheckSuccess": "_LvAQW_officialCheckSuccess",
			"officialError": "_LvAQW_officialError",
			"officialHeader": "_LvAQW_officialHeader",
			"officialLabel": "_LvAQW_officialLabel",
			"officialPackage": "_LvAQW_officialPackage",
			"officialPanel": "_LvAQW_officialPanel",
			"officialRow": "_LvAQW_officialRow",
			"officialRowMain": "_LvAQW_officialRowMain",
			"officialState": "_LvAQW_officialState",
			"officialStateOn": "_LvAQW_officialStateOn",
			"officialValue": "_LvAQW_officialValue"
		};
		//#endregion
		//#region official-sidechat.version.json
		var _package = "@deepseek-ai/dsh-client-ui-sidechat";
		var minimumVersion = "0.3.0-rc.2";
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
		/** Render the human-readable part of a plugin-manager or Remote failure. */
		function managementErrorText(error) {
			return error.diagnostic?.trim() || error.message?.trim() || error.code || "plugin-manager request failed";
		}
		/** Throw when a change was accepted as a request but failed to apply. */
		function assertApplied(change, fallback) {
			const { application } = change;
			if (application === "failed" || application === "overridden" || application === "cancelled") throw new Error(change.error === void 0 ? fallback : managementErrorText(change.error));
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
				const listed = await manager.listBundles({ names: [OFFICIAL_PACKAGE] });
				if (!listed.ok) return {
					manager: true,
					installed: false,
					enabled: false,
					active,
					expected: OFFICIAL_VERSION,
					minimum: OFFICIAL_MIN_VERSION,
					inSync: false,
					error: managementErrorText(listed.error)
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
				const listed = await manager.listBundles({ names: [OFFICIAL_PACKAGE] });
				if (!listed.ok) throw new Error(managementErrorText(listed.error));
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
					if (!result.ok) throw new Error(managementErrorText(result.error));
					restart = assertApplied(result.value, t("installFailed"));
					message = restart ? t("installRestart") : t("installSuccess");
				} else {
					const enabled = await manager.setBundleEnabled(OFFICIAL_PACKAGE, true);
					if (!enabled.ok) throw new Error(managementErrorText(enabled.error));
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
				const offChanged = ctx.remote.$on("plugin-manager/changed", run);
				const offReset = ctx.on("connection/reset", run);
				return () => {
					disposed = true;
					offChanged();
					offReset();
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
				className: panel_module_css_default.officialPanel,
				"aria-label": t("officialPanelTitle"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: panel_module_css_default.officialHeader,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", { children: [t("officialPanelTitle"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: panel_module_css_default.officialPackage,
						children: OFFICIAL_PACKAGE
					})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("officialPanelHint") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: panel_module_css_default.officialCheckArea,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							size: "sm",
							variant: "outline",
							disabled: checking,
							onClick: () => {
								runCheck();
							},
							children: checking ? t("officialChecking") : t("officialActionRefresh")
						}), checkResult === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: checkResult === "success" ? panel_module_css_default.officialCheckSuccess : panel_module_css_default.officialCheckError,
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
					className: panel_module_css_default.officialCard,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: panel_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: panel_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: panel_module_css_default.officialLabel,
									children: t("officialExpectedVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: panel_module_css_default.officialValue,
								children: status?.expected ?? "…"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: panel_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: panel_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: panel_module_css_default.officialLabel,
									children: t("officialMinimumVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: panel_module_css_default.officialValue,
								children: OFFICIAL_MIN_VERSION
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: panel_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: panel_module_css_default.officialRowMain,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: panel_module_css_default.officialLabel,
									children: t("officialInstalledVersion")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: panel_module_css_default.officialValue,
								children: status?.version ?? (status?.installed === false ? t("officialStatusNotInstalled") : "…")
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: panel_module_css_default.officialRow,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: panel_module_css_default.officialRowMain,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: panel_module_css_default.officialLabel,
									children: t("officialStatus")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: settled ? panel_module_css_default.officialStateOn : panel_module_css_default.officialState,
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
							className: panel_module_css_default.officialError,
							role: "alert",
							children: error
						}),
						status?.error === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: panel_module_css_default.officialError,
							role: "alert",
							children: status.error
						})
					]
				})]
			});
		}
		//#endregion
		//#region \0dsh-css-module:/Users/mono/code/dsh-side-chat/src/client/feedback/toast.module.css.mjs
		var toast_module_css_default = {
			"side-chat-toast-in": "_41HP1G_side-chat-toast-in",
			"sideChatToast": "_41HP1G_sideChatToast",
			"sideChatToastAction": "_41HP1G_sideChatToastAction",
			"sideChatToastError": "_41HP1G_sideChatToastError",
			"sideChatToastIcon": "_41HP1G_sideChatToastIcon",
			"sideChatToastIconError": "_41HP1G_sideChatToastIconError",
			"sideChatToastIconSuccess": "_41HP1G_sideChatToastIconSuccess",
			"sideChatToastSuccess": "_41HP1G_sideChatToastSuccess",
			"sideChatToastText": "_41HP1G_sideChatToastText"
		};
		//#endregion
		//#region src/client/feedback/Toast.tsx
		/** Toast for official-plugin installation and status feedback. */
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
				className: `${toast_module_css_default.sideChatToast} ${notice.tone === "success" ? toast_module_css_default.sideChatToastSuccess : notice.tone === "error" ? toast_module_css_default.sideChatToastError : ""}`,
				role: notice.tone === "error" ? "alert" : "status",
				"aria-live": "polite",
				children: [
					notice.tone === "success" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `${toast_module_css_default.sideChatToastIcon} ${toast_module_css_default.sideChatToastIconSuccess}`,
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCheckCircleOutlineRegular, { size: 16 })
					}),
					notice.tone === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `${toast_module_css_default.sideChatToastIcon} ${toast_module_css_default.sideChatToastIconError}`,
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconWarningOutlineRegular, { size: 16 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: toast_module_css_default.sideChatToastText,
						children: notice.text
					}),
					notice.action === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: toast_module_css_default.sideChatToastAction,
						onClick: () => {
							notice.action?.onClick();
						},
						children: notice.action.label
					})
				]
			}, notice.serial);
		}
		//#endregion
		//#region \0dsh-css-module:/Users/mono/code/dsh-side-chat/src/client/sidechat/add-tab-menu.module.css.mjs
		var add_tab_menu_module_css_default = { "label": "Ey5JzW_label" };
		//#endregion
		//#region src/client/sidechat/add-tab-menu.tsx
		/** Closed side-conversation rows for the right-sidebar add-tab menu. */
		/** Address prefix used by the official sidechat resource provider. */
		const SIDECHAT_ADDRESS = "dsh-resource://sidechat/session/";
		/** Interactions the sidebar rows and tab titles surface as a warning dot. */
		const WAITING_KINDS = /* @__PURE__ */ new Set([
			"approval",
			"plan-review",
			"question"
		]);
		/**
		* Canonical resource address for one side-conversation child.
		* @param childId - sidechat Session identity.
		* @returns its `dsh-resource://` address.
		*/
		function sideChatAddress(childId) {
			return `${SIDECHAT_ADDRESS}${encodeURIComponent(childId)}`;
		}
		/**
		* Resolve the leading icon state used by a sidechat tab title, for a menu row.
		* @param status - the Session's live status, when loaded.
		* @param running - the Session list's running flag, as a fallback.
		* @returns warning for a pending interaction, ongoing while running, else idle.
		*/
		function sideChatIconState(status, running) {
			if (status?.pendingInteraction !== void 0 && WAITING_KINDS.has(status.pendingInteraction.kind)) return "warning";
			return status?.running ?? running ? "ongoing" : "idle";
		}
		/**
		* List closed, unarchived side conversations of the current main conversation.
		* Rows reuse the shared menu-row component; the pinned Start-page footer stays
		* in the menu rendered by the sidebar-right owner.
		* @param props - session identity, owner callbacks and the root context.
		* @returns menu rows, or nothing when every side conversation is open or archived.
		*/
		function SideChatAddTabMenu({ ctx, sessionId, dismiss, useSessions, useWorkspaces, useSessionStatus }) {
			const sessions = useSessions((list) => list);
			const archivedSessionIds = useWorkspaces((state) => state.archivedSessionIds);
			const statuses = useSessionStatus((snapshot) => snapshot);
			const sidebar = ctx.sidebarRight;
			const openTabs = (0, react.useSyncExternalStore)(sidebar.openTabs.subscribe, sidebar.openTabs.getSnapshot);
			const ids = sessions.projectionsBySession[sessionId]?.values.sideConversations ?? [];
			const openContents = new Set(openTabs.filter((tab) => tab.sessionId === sessionId && tab.kind === "sidechat").map((tab) => tab.contentId));
			const closed = ids.filter((id) => !archivedSessionIds.includes(id) && !openContents.has(sideChatAddress(id))).flatMap((id) => {
				const summary = sessions.byId[id];
				return summary === void 0 ? [] : [{
					id,
					title: summary.displayTitle,
					updatedAt: summary.updatedAt,
					running: summary.running
				}];
			}).sort((left, right) => right.updatedAt - left.updatedAt);
			if (closed.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: closed.map((entry) => {
				const state = sideChatIconState(statuses.get(entry.id), entry.running);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.MenuItemButton, {
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							display: "inline-flex",
							flexShrink: 0,
							alignItems: "center",
							justifyContent: "center",
							width: 16,
							height: 16
						},
						"aria-hidden": "true",
						children: state === "idle" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconQueueOutlineRegular, { size: 16 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, { state })
					}),
					onSelect: () => {
						dismiss();
						ctx.sidebarRight.openResourceIn(sessionId, sideChatAddress(entry.id), { kind: "sidechat" });
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: add_tab_menu_module_css_default.label,
						title: entry.title,
						children: entry.title
					})
				}, entry.id);
			}) });
		}
		//#endregion
		//#region src/client/mount.ts
		/** Client contributions that are specific to this companion bundle. */
		/** Stable overlay id for the install and official-plugin feedback toast. */
		const TOAST_ID = "monozx-sidechat-enhancements.toast";
		/**
		* Register the official-plugin status panel and its feedback toast. Both must
		* exist before (and without) the official side-chat plugin so a missing plugin
		* can offer its explicit install action.
		* @param ctx - Client root carrying slots, locale and the Sidebar.
		*/
		function mountSideChatEnhancements(ctx) {
			const t = ctx.locale.bind(NS);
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
				id: TOAST_ID
			}, SideChatToast)), "side-chat: feedback toast");
			ctx.effect(() => ctx.slots.inject("sidebar.right.tab.add.actions", () => ctx.slots.register({
				name: "sidebar.right.tab.add.actions",
				id: "sidechat.closed-history",
				order: 10,
				inject: () => ({ ctx })
			}, SideChatAddTabMenu)), "side-chat: closed sidechat menu rows");
		}
		//#endregion
		//#region src/client/index.ts
		/** Services required before this bundle's UI can mount. */
		const inject = [
			"remote",
			"slots",
			"locale",
			"sidebarRight"
		];
		/** Session marker so the proactive install banner appears at most once. */
		const INSTALL_PROMPT_KEY = "sidechat-enhancements:official-install-prompt";
		/**
		* Show a one-time top banner with the install action while the official plugin
		* is missing. The Plugins-page status panel remains the persistent install entry.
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
		* Register the bundle's copy and shell UI, and track whether the official
		* `remote.sidechat` service is present.
		* @param ctx - Client root.
		* @returns the disposer for every registration and timer.
		*/
		async function apply(ctx) {
			for (const [locale, dictionary] of Object.entries(dictionaries)) ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `side-chat: ${locale} copy`);
			const t = ctx.locale.bind(NS);
			mountSideChatEnhancements(ctx);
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
			syncAvailability();
			ctx.effect(() => {
				const offChanged = ctx.remote.$on("plugin-manager/changed", syncAvailabilitySoon);
				const offReset = ctx.on("connection/reset", syncAvailabilitySoon);
				return () => {
					offChanged();
					offReset();
				};
			}, "side-chat: plugin manager availability events");
			const missingTimer = setTimeout(() => {
				syncAvailability();
				if (read("remote.sidechat") === void 0) {
					officialSideChat.markMissing();
					showInstallPrompt(ctx, t);
				}
			}, 1500);
			return () => {
				disposed = true;
				clearTimeout(missingTimer);
			};
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	},
	meta: () => ({ stylesheets: {
		"src/client/official/panel.module.css": { text: () => "._LvAQW_officialPanel{gap:12px;min-width:0;font-size:13px;display:grid}._LvAQW_officialHeader{justify-content:space-between;align-items:flex-start;gap:16px;display:flex}._LvAQW_officialPanel h3{margin:0;font-size:14px;font-weight:500}._LvAQW_officialPanel p{color:var(--dsw-alias-label-secondary);margin:4px 0 0;line-height:1.6}._LvAQW_officialPackage{color:var(--dsw-alias-label-tertiary);margin-left:8px;font-size:11px;font-weight:400}._LvAQW_officialCheckArea{flex-direction:column;flex:none;align-items:flex-end;gap:6px;display:flex}._LvAQW_officialCheckSuccess,._LvAQW_officialCheckError{align-items:center;gap:4px;font-size:12px;line-height:18px;display:inline-flex}._LvAQW_officialCheckSuccess{color:var(--dsw-alias-state-success-primary)}._LvAQW_officialCheckError{color:var(--dsw-alias-state-error-primary)}._LvAQW_officialCard{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);min-width:0}._LvAQW_officialCard>*+*{border-top:.5px solid var(--dsw-alias-border-l3)}._LvAQW_officialRow{box-sizing:border-box;flex-wrap:wrap;align-items:center;gap:12px;min-height:64px;padding:16px;display:flex}._LvAQW_officialRowMain{flex:1;gap:2px;min-width:140px;display:grid}._LvAQW_officialLabel{color:var(--dsw-alias-label-primary);font-weight:500}._LvAQW_officialValue{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}._LvAQW_officialState,._LvAQW_officialStateOn{color:var(--dsw-alias-label-secondary)}._LvAQW_officialStateOn{color:var(--dsw-alias-state-success-primary)}._LvAQW_officialError{padding:12px 16px;color:var(--dsw-alias-state-error-primary)!important;margin:0!important}@media (width<=560px){._LvAQW_officialHeader{flex-direction:column}}" },
		"src/client/feedback/toast.module.css": { text: () => "._41HP1G_sideChatToast{z-index:1100;pointer-events:none;border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-toast-bg);width:max-content;max-width:min(640px,100vw - 48px);color:var(--dsw-alias-toast-label);box-shadow:var(--dsw-shadow-lv3);align-items:center;gap:10px;padding:12px 16px;font-size:14px;line-height:22px;animation:.16s ease-out _41HP1G_side-chat-toast-in;display:flex;position:fixed;top:40px;left:50%;transform:translate(-50%)}._41HP1G_sideChatToastText{min-width:0}._41HP1G_sideChatToastAction{color:var(--dsw-alias-toast-action);font:inherit;cursor:pointer;pointer-events:auto;background:0 0;border:0;flex:none;margin-inline-start:3px;padding:0}._41HP1G_sideChatToastAction:hover{opacity:.8}._41HP1G_sideChatToastIcon{flex:none;place-items:center;display:grid}._41HP1G_sideChatToastIconSuccess{color:var(--dsw-alias-state-success-primary)}._41HP1G_sideChatToastIconError{color:var(--dsw-alias-state-error-primary)}._41HP1G_sideChatToastSuccess{box-shadow:var(--dsw-shadow-lv3), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-success-primary) 35%, transparent)}._41HP1G_sideChatToastError{box-shadow:var(--dsw-shadow-lv3), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent)}@keyframes _41HP1G_side-chat-toast-in{0%{opacity:0;transform:translate(-50%,-6px)}to{opacity:1;transform:translate(-50%)}}@media (prefers-reduced-motion:reduce){._41HP1G_sideChatToast{animation:none}}" },
		"src/client/sidechat/add-tab-menu.module.css": { text: () => ".Ey5JzW_label{text-overflow:ellipsis;white-space:nowrap;min-width:0;display:block;overflow:hidden}" },
		"src/client/sidechat/tabs.module.css": { text: () => "[data-sidebar-right-session] [data-dockkit-tab],[data-dockkit-strip-tabs] [data-dockkit-tab]{min-width:136px}" }
	} })
});

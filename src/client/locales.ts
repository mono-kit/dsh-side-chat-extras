/** Localized copy for the official-plugin status and install UI. */

/** Client locale namespace of this bundle. */
export const NS = 'sideChatEnhancements'

/** One language's copy; the index signature is what the locale registry stores. */
export interface Dictionary extends Readonly<Record<string, string>> {
  readonly installHint: string
  readonly installAction: string
  readonly installInstalling: string
  readonly installSuccess: string
  readonly installRestart: string
  readonly installFailed: string
  readonly installUnavailable: string
  readonly installAlreadyEnabled: string
  readonly installActivationTimeout: string
  readonly officialPanelTitle: string
  readonly officialPanelHint: string
  readonly officialExpectedVersion: string
  readonly officialInstalledVersion: string
  readonly officialStatus: string
  readonly officialStatusNotInstalled: string
  readonly officialStatusDisabled: string
  readonly officialStatusMismatch: string
  readonly officialStatusPending: string
  readonly officialStatusRunning: string
  readonly officialActionInstall: string
  readonly officialActionUpdate: string
  readonly officialActionEnable: string
  readonly officialActionActivate: string
  readonly officialActionRefresh: string
  readonly officialChecking: string
  readonly officialManagerUnavailable: string
  readonly officialMinimumVersion: string
  readonly officialStatusBelowMinimum: string
  readonly officialStatusTargetBelowMinimum: string
  readonly installBelowMinimum: string
  readonly officialCheckedSuccess: string
  readonly officialCheckedFailed: string
  readonly officialCheckedUnknownError: string
}

/** Chinese copy. */
export const zh: Dictionary = {
  installHint: '需要先安装官方 Side chat 插件',
  installAction: '安装官方插件',
  installInstalling: '正在安装…',
  installSuccess: '官方 Side chat 插件已安装',
  installRestart: '已安装/启用；如未生效请重启 DSH',
  installFailed: '安装官方 Side chat 插件失败',
  installUnavailable: '当前 profile 不支持自动安装，请到 Plugins 安装官方 Side chat 插件',
  installAlreadyEnabled: '已安装并启用；若未生效请重启 DSH',
  installActivationTimeout: '安装/启用已完成，但官方插件未激活；请重启 DSH 后重试',
  officialPanelTitle: '官方 Side chat 插件',
  officialPanelHint: '检测安装版本是否与当前 DSH 构建匹配，并安装 catalog 对应版本。',
  officialExpectedVersion: 'DSH 对应版本',
  officialInstalledVersion: '已安装版本',
  officialStatus: '状态',
  officialStatusNotInstalled: '未安装',
  officialStatusDisabled: '已安装，未启用',
  officialStatusMismatch: '版本不匹配',
  officialStatusPending: '已启用，等待激活',
  officialStatusRunning: '运行中',
  officialActionInstall: '安装对应版本',
  officialActionUpdate: '更新到对应版本',
  officialActionEnable: '启用',
  officialActionActivate: '重新激活',
  officialActionRefresh: '重新检测',
  officialChecking: '正在检测…',
  officialManagerUnavailable: 'Plugin Manager 当前不可用',
  officialMinimumVersion: '最低支持版本',
  officialStatusBelowMinimum: '已安装版本低于最低要求',
  officialStatusTargetBelowMinimum: '目标版本低于最低要求，已禁止安装',
  installBelowMinimum: '官方插件版本低于最低要求，已禁止安装',
  officialCheckedSuccess: '检测成功',
  officialCheckedFailed: '检测失败',
  officialCheckedUnknownError: '未知错误',
}

/** English copy; every other built-in locale falls back to it for now. */
export const en: Dictionary = {
  installHint: 'The official Side chat plugin is required',
  installAction: 'Install official plugin',
  installInstalling: 'Installing…',
  installSuccess: 'Official Side chat plugin installed',
  installRestart: 'Installed/enabled; restart DSH if it does not appear',
  installFailed: 'Could not install the official Side chat plugin',
  installUnavailable: 'This profile cannot install it automatically; use Plugins to install the official Side chat plugin',
  installAlreadyEnabled: 'Installed and enabled; restart DSH if it does not appear',
  installActivationTimeout: 'Installed/enabled, but the official plugin did not activate; restart DSH and retry',
  officialPanelTitle: 'Official Side chat plugin',
  officialPanelHint: 'Check whether the installed version matches this DSH build, and install the paired catalog version.',
  officialExpectedVersion: 'DSH-paired version',
  officialInstalledVersion: 'Installed version',
  officialStatus: 'Status',
  officialStatusNotInstalled: 'Not installed',
  officialStatusDisabled: 'Installed, disabled',
  officialStatusMismatch: 'Version mismatch',
  officialStatusPending: 'Enabled, waiting for activation',
  officialStatusRunning: 'Running',
  officialActionInstall: 'Install paired version',
  officialActionUpdate: 'Update to paired version',
  officialActionEnable: 'Enable',
  officialActionActivate: 'Reactivate',
  officialActionRefresh: 'Check again',
  officialChecking: 'Checking…',
  officialManagerUnavailable: 'Plugin Manager is unavailable',
  officialMinimumVersion: 'Minimum supported version',
  officialStatusBelowMinimum: 'Installed version is below the minimum',
  officialStatusTargetBelowMinimum: 'Target version is below the minimum; installation blocked',
  installBelowMinimum: 'The official plugin target is below the minimum version; installation blocked',
  officialCheckedSuccess: 'Check succeeded',
  officialCheckedFailed: 'Check failed',
  officialCheckedUnknownError: 'unknown error',
}

/** Japanese copy. */
export const ja: Dictionary = {
  installHint: '公式のサイド会話プラグインが必要です',
  installAction: '公式プラグインをインストール',
  installInstalling: 'インストール中…',
  installSuccess: '公式のサイド会話プラグインをインストールしました',
  installRestart: 'インストール／有効化しました。表示されない場合は DSH を再起動してください',
  installFailed: '公式のサイド会話プラグインをインストールできませんでした',
  installUnavailable: 'このプロファイルでは自動インストールできません。Plugins から公式のサイド会話プラグインをインストールしてください',
  installAlreadyEnabled: 'インストール済みで有効です。表示されない場合は DSH を再起動してください',
  installActivationTimeout: 'インストール／有効化は完了しましたが、公式プラグインが有効になりませんでした。DSH を再起動して再試行してください',
  officialPanelTitle: '公式のサイド会話プラグイン',
  officialPanelHint: 'インストール済みのバージョンが現在の DSH ビルドと一致するかを確認し、カタログの対応バージョンをインストールします。',
  officialExpectedVersion: 'DSH の対応バージョン',
  officialInstalledVersion: 'インストール済みバージョン',
  officialStatus: 'ステータス',
  officialStatusNotInstalled: '未インストール',
  officialStatusDisabled: 'インストール済み、無効',
  officialStatusMismatch: 'バージョン不一致',
  officialStatusPending: '有効、有効化を待機中',
  officialStatusRunning: '実行中',
  officialActionInstall: '対応バージョンをインストール',
  officialActionUpdate: '対応バージョンに更新',
  officialActionEnable: '有効にする',
  officialActionActivate: '再度有効化',
  officialActionRefresh: '再確認',
  officialChecking: '確認中…',
  officialManagerUnavailable: 'Plugin Manager が利用できません',
  officialMinimumVersion: '最低サポートバージョン',
  officialStatusBelowMinimum: 'インストール済みバージョンが最低要件を下回っています',
  officialStatusTargetBelowMinimum: 'ターゲットバージョンが最低要件を下回っているため、インストールできません',
  installBelowMinimum: '公式プラグインのターゲットバージョンが最低要件を下回っているため、インストールできません',
  officialCheckedSuccess: '確認に成功しました',
  officialCheckedFailed: '確認に失敗しました',
  officialCheckedUnknownError: '不明なエラー',
}

/** Spanish copy. */
export const es: Dictionary = {
  installHint: 'Se requiere el plugin oficial de conversaciones laterales',
  installAction: 'Instalar el plugin oficial',
  installInstalling: 'Instalando…',
  installSuccess: 'Plugin oficial de conversaciones laterales instalado',
  installRestart: 'Instalado/activado; reinicia DSH si no aparece',
  installFailed: 'No se pudo instalar el plugin oficial de conversaciones laterales',
  installUnavailable: 'Este perfil no puede instalarlo automáticamente; usa Plugins para instalar el plugin oficial de conversaciones laterales',
  installAlreadyEnabled: 'Instalado y activado; reinicia DSH si no aparece',
  installActivationTimeout: 'Instalado/activado, pero el plugin oficial no se activó; reinicia DSH e inténtalo de nuevo',
  officialPanelTitle: 'Plugin oficial de conversaciones laterales',
  officialPanelHint: 'Comprueba si la versión instalada coincide con esta compilación de DSH e instala la versión correspondiente del catálogo.',
  officialExpectedVersion: 'Versión correspondiente de DSH',
  officialInstalledVersion: 'Versión instalada',
  officialStatus: 'Estado',
  officialStatusNotInstalled: 'No instalado',
  officialStatusDisabled: 'Instalado, desactivado',
  officialStatusMismatch: 'Versión no coincidente',
  officialStatusPending: 'Activado, esperando activación',
  officialStatusRunning: 'En ejecución',
  officialActionInstall: 'Instalar versión correspondiente',
  officialActionUpdate: 'Actualizar a la versión correspondiente',
  officialActionEnable: 'Activar',
  officialActionActivate: 'Reactivar',
  officialActionRefresh: 'Comprobar de nuevo',
  officialChecking: 'Comprobando…',
  officialManagerUnavailable: 'Plugin Manager no está disponible',
  officialMinimumVersion: 'Versión mínima admitida',
  officialStatusBelowMinimum: 'La versión instalada es inferior al mínimo',
  officialStatusTargetBelowMinimum: 'La versión de destino es inferior al mínimo; instalación bloqueada',
  installBelowMinimum: 'La versión de destino del plugin oficial es inferior a la mínima; instalación bloqueada',
  officialCheckedSuccess: 'Comprobación correcta',
  officialCheckedFailed: 'Error en la comprobación',
  officialCheckedUnknownError: 'error desconocido',
}

/** French copy. */
export const fr: Dictionary = {
  installHint: 'Le plugin officiel des conversations latérales est requis',
  installAction: 'Installer le plugin officiel',
  installInstalling: 'Installation…',
  installSuccess: 'Plugin officiel des conversations latérales installé',
  installRestart: 'Installé/activé ; redémarrez DSH s’il n’apparaît pas',
  installFailed: 'Impossible d’installer le plugin officiel des conversations latérales',
  installUnavailable: 'Ce profil ne peut pas l’installer automatiquement ; utilisez Plugins pour installer le plugin officiel des conversations latérales',
  installAlreadyEnabled: 'Installé et activé ; redémarrez DSH s’il n’apparaît pas',
  installActivationTimeout: 'Installé/activé, mais le plugin officiel ne s’est pas activé ; redémarrez DSH et réessayez',
  officialPanelTitle: 'Plugin officiel des conversations latérales',
  officialPanelHint: 'Vérifiez si la version installée correspond à cette version de DSH et installez la version associée du catalogue.',
  officialExpectedVersion: 'Version associée à DSH',
  officialInstalledVersion: 'Version installée',
  officialStatus: 'État',
  officialStatusNotInstalled: 'Non installé',
  officialStatusDisabled: 'Installé, désactivé',
  officialStatusMismatch: 'Version incompatible',
  officialStatusPending: 'Activé, en attente d’activation',
  officialStatusRunning: 'En cours d’exécution',
  officialActionInstall: 'Installer la version associée',
  officialActionUpdate: 'Mettre à jour vers la version associée',
  officialActionEnable: 'Activer',
  officialActionActivate: 'Réactiver',
  officialActionRefresh: 'Vérifier à nouveau',
  officialChecking: 'Vérification…',
  officialManagerUnavailable: 'Plugin Manager est indisponible',
  officialMinimumVersion: 'Version minimale prise en charge',
  officialStatusBelowMinimum: 'La version installée est inférieure au minimum',
  officialStatusTargetBelowMinimum: 'La version cible est inférieure au minimum ; installation bloquée',
  installBelowMinimum: 'La version cible du plugin officiel est inférieure au minimum ; installation bloquée',
  officialCheckedSuccess: 'Vérification réussie',
  officialCheckedFailed: 'Échec de la vérification',
  officialCheckedUnknownError: 'erreur inconnue',
}

/** German copy. */
export const de: Dictionary = {
  installHint: 'Das offizielle Seitengespräche-Plugin ist erforderlich',
  installAction: 'Offizielles Plugin installieren',
  installInstalling: 'Wird installiert…',
  installSuccess: 'Offizielles Seitengespräche-Plugin installiert',
  installRestart: 'Installiert/aktiviert; starte DSH neu, falls es nicht erscheint',
  installFailed: 'Das offizielle Seitengespräche-Plugin konnte nicht installiert werden',
  installUnavailable: 'Dieses Profil kann es nicht automatisch installieren; installiere das offizielle Seitengespräche-Plugin über Plugins',
  installAlreadyEnabled: 'Installiert und aktiviert; starte DSH neu, falls es nicht erscheint',
  installActivationTimeout: 'Installiert/aktiviert, aber das offizielle Plugin wurde nicht aktiv; starte DSH neu und versuche es erneut',
  officialPanelTitle: 'Offizielles Seitengespräche-Plugin',
  officialPanelHint: 'Prüfe, ob die installierte Version zu diesem DSH-Build passt, und installiere die passende Katalogversion.',
  officialExpectedVersion: 'Passende DSH-Version',
  officialInstalledVersion: 'Installierte Version',
  officialStatus: 'Status',
  officialStatusNotInstalled: 'Nicht installiert',
  officialStatusDisabled: 'Installiert, deaktiviert',
  officialStatusMismatch: 'Versionskonflikt',
  officialStatusPending: 'Aktiviert, wartet auf Aktivierung',
  officialStatusRunning: 'Wird ausgeführt',
  officialActionInstall: 'Passende Version installieren',
  officialActionUpdate: 'Auf passende Version aktualisieren',
  officialActionEnable: 'Aktivieren',
  officialActionActivate: 'Erneut aktivieren',
  officialActionRefresh: 'Erneut prüfen',
  officialChecking: 'Wird geprüft…',
  officialManagerUnavailable: 'Plugin Manager ist nicht verfügbar',
  officialMinimumVersion: 'Mindestversion',
  officialStatusBelowMinimum: 'Die installierte Version liegt unter der Mindestversion',
  officialStatusTargetBelowMinimum: 'Die Zielversion liegt unter der Mindestversion; Installation blockiert',
  installBelowMinimum: 'Die Zielversion des offiziellen Plugins liegt unter der Mindestversion; Installation blockiert',
  officialCheckedSuccess: 'Prüfung erfolgreich',
  officialCheckedFailed: 'Prüfung fehlgeschlagen',
  officialCheckedUnknownError: 'unbekannter Fehler',
}

/** Russian copy. */
export const ru: Dictionary = {
  installHint: 'Требуется официальный плагин боковых разговоров',
  installAction: 'Установить официальный плагин',
  installInstalling: 'Установка…',
  installSuccess: 'Официальный плагин боковых разговоров установлен',
  installRestart: 'Установлен/включён; перезапустите DSH, если он не появился',
  installFailed: 'Не удалось установить официальный плагин боковых разговоров',
  installUnavailable: 'Этот профиль не может установить его автоматически; установите официальный плагин боковых разговоров через Plugins',
  installAlreadyEnabled: 'Установлен и включён; перезапустите DSH, если он не появился',
  installActivationTimeout: 'Установлен/включён, но официальный плагин не активировался; перезапустите DSH и повторите попытку',
  officialPanelTitle: 'Официальный плагин боковых разговоров',
  officialPanelHint: 'Проверьте, соответствует ли установленная версия этой сборке DSH, и установите соответствующую версию из каталога.',
  officialExpectedVersion: 'Версия, соответствующая DSH',
  officialInstalledVersion: 'Установленная версия',
  officialStatus: 'Состояние',
  officialStatusNotInstalled: 'Не установлен',
  officialStatusDisabled: 'Установлен, отключён',
  officialStatusMismatch: 'Несовпадение версий',
  officialStatusPending: 'Включён, ожидает активации',
  officialStatusRunning: 'Работает',
  officialActionInstall: 'Установить соответствующую версию',
  officialActionUpdate: 'Обновить до соответствующей версии',
  officialActionEnable: 'Включить',
  officialActionActivate: 'Активировать снова',
  officialActionRefresh: 'Проверить снова',
  officialChecking: 'Проверка…',
  officialManagerUnavailable: 'Plugin Manager недоступен',
  officialMinimumVersion: 'Минимальная поддерживаемая версия',
  officialStatusBelowMinimum: 'Установленная версия ниже минимальной',
  officialStatusTargetBelowMinimum: 'Целевая версия ниже минимальной; установка заблокирована',
  installBelowMinimum: 'Целевая версия официального плагина ниже минимальной; установка заблокирована',
  officialCheckedSuccess: 'Проверка выполнена',
  officialCheckedFailed: 'Ошибка проверки',
  officialCheckedUnknownError: 'неизвестная ошибка',
}

/** Portuguese copy. */
export const pt: Dictionary = {
  installHint: 'O plugin oficial de conversas laterais é necessário',
  installAction: 'Instalar plugin oficial',
  installInstalling: 'Instalando…',
  installSuccess: 'Plugin oficial de conversas laterais instalado',
  installRestart: 'Instalado/ativado; reinicie o DSH se não aparecer',
  installFailed: 'Não foi possível instalar o plugin oficial de conversas laterais',
  installUnavailable: 'Este perfil não pode instalá-lo automaticamente; use Plugins para instalar o plugin oficial de conversas laterais',
  installAlreadyEnabled: 'Instalado e ativado; reinicie o DSH se não aparecer',
  installActivationTimeout: 'Instalado/ativado, mas o plugin oficial não foi ativado; reinicie o DSH e tente novamente',
  officialPanelTitle: 'Plugin oficial de conversas laterais',
  officialPanelHint: 'Verifique se a versão instalada corresponde a esta compilação do DSH e instale a versão correspondente do catálogo.',
  officialExpectedVersion: 'Versão correspondente do DSH',
  officialInstalledVersion: 'Versão instalada',
  officialStatus: 'Status',
  officialStatusNotInstalled: 'Não instalado',
  officialStatusDisabled: 'Instalado, desativado',
  officialStatusMismatch: 'Versão incompatível',
  officialStatusPending: 'Ativado, aguardando ativação',
  officialStatusRunning: 'Em execução',
  officialActionInstall: 'Instalar versão correspondente',
  officialActionUpdate: 'Atualizar para a versão correspondente',
  officialActionEnable: 'Ativar',
  officialActionActivate: 'Reativar',
  officialActionRefresh: 'Verificar novamente',
  officialChecking: 'Verificando…',
  officialManagerUnavailable: 'Plugin Manager indisponível',
  officialMinimumVersion: 'Versão mínima suportada',
  officialStatusBelowMinimum: 'A versão instalada está abaixo do mínimo',
  officialStatusTargetBelowMinimum: 'A versão de destino está abaixo do mínimo; instalação bloqueada',
  installBelowMinimum: 'A versão de destino do plugin oficial está abaixo da versão mínima; instalação bloqueada',
  officialCheckedSuccess: 'Verificação bem-sucedida',
  officialCheckedFailed: 'Falha na verificação',
  officialCheckedUnknownError: 'erro desconhecido',
}

/** Dictionaries registered for every built-in locale. */
export const dictionaries: Readonly<Record<string, Dictionary>> = {
  zh,
  en,
  ja,
  es,
  fr,
  de,
  ru,
  pt,
}

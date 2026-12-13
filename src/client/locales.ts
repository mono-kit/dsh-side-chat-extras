/** Localized Start-page card copy for the side chat bundle. */

/** Client locale namespace of this bundle. */
export const NS = 'sideChatExtras'

/** One language's copy; the index signature is what the locale registry stores. */
export interface Dictionary extends Readonly<Record<string, string>> {
  readonly title: string
  readonly description: string
  readonly openFailed: string
  readonly shortcutNew: string
  readonly askSideChat: string
  readonly quoteText: string
  readonly settingsTitle: string
  readonly settingsIntro: string
  readonly askEnabled: string
  readonly askHint: string
  readonly reuseActive: string
  readonly reuseActiveHint: string
  readonly reuseHint: string
  readonly settingsUnavailable: string
  readonly saveFailed: string
  readonly createFailed: string
  readonly askFailed: string
  readonly close: string
  readonly installHint: string
  readonly installAction: string
  readonly installInstalling: string
  readonly installActivating: string
  readonly installSuccess: string
  readonly installRestart: string
  readonly installFailed: string
  readonly installUnavailable: string
  readonly installAlreadyEnabled: string
  readonly installVersionMismatch: string
  readonly installActivationTimeout: string
  readonly forkUnavailable: string
  readonly forkBadSource: string
  readonly workspaceAttachFailed: string
  readonly sourceNotFound: string
  readonly officialInactive: string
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
  title: '侧边聊天',
  description: '新开一个侧边对话，在右侧栏继续',
  openFailed: '无法创建侧边对话，请稍后再试',
  shortcutNew: '新建侧边聊天',
  askSideChat: '在侧聊中提问',
  quoteText: '引用文本',
  settingsTitle: '侧聊扩展',
  settingsIntro: '配置侧聊入口、Ask 行为与序号记录。',
  askEnabled: '在选中文字浮层显示 Ask in side chat',
  askHint: '关闭后只保留官方的 Quote text。',
  reuseActive: 'Ask 时优先复用当前 active 的侧聊',
  reuseActiveHint: '关闭后每次 Ask 都会新建侧聊。',
  reuseHint: '关闭后每次 Ask 都会新建一个侧聊。',
  settingsUnavailable: 'Host 设置服务当前不可用；修改只能保存在当前页面。',
  saveFailed: '设置保存失败',
  createFailed: '无法创建侧边对话，请稍后再试。',
  askFailed: '无法把引用写入侧聊。',
  close: '关闭',
  installHint: '需要先安装官方 Side chat 插件',
  installAction: '安装官方插件',
  installInstalling: '正在安装…',
  installActivating: '已安装，正在激活…',
  installSuccess: '官方 Side chat 插件已安装',
  installRestart: '已安装/启用；如未生效请重启 DSH',
  installFailed: '安装官方 Side chat 插件失败',
  installUnavailable: '当前 profile 不支持自动安装，请到 Plugins 安装官方 Side chat 插件',
  installAlreadyEnabled: '已安装并启用；若未生效请重启 DSH',
  installVersionMismatch: '已安装的官方插件版本与当前 DSH 不匹配，请到 Plugins 更新',
  installActivationTimeout: '安装/启用已完成，但官方插件未激活；请重启 DSH 后重试',
  forkUnavailable: '当前会话没有可用的已开始轮次，无法创建侧聊；先发送一条消息后再试。',
  forkBadSource: '当前会话不能创建侧聊（subagent 或 side 会话不可作为源）。',
  workspaceAttachFailed: '侧聊已创建，但无法加入当前 Workspace。',
  sourceNotFound: '源会话不存在，请刷新后重试。',
  officialInactive: '官方 Side chat 插件未激活；请在 Plugins 启用或重启 DSH。',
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
  title: 'Side chat',
  description: 'Start a new side conversation in the right sidebar',
  openFailed: 'Could not start a side conversation. Try again later.',
  shortcutNew: 'New side chat',
  askSideChat: 'Ask in side chat',
  quoteText: 'Quote text',
  settingsTitle: 'Side chat extras',
  settingsIntro: 'Configure the side chat entry, Ask behavior and numbering.',
  askEnabled: 'Show Ask in side chat in the text selection surface',
  askHint: 'When off, only the shipped Quote text action remains.',
  reuseActive: 'Reuse the active side chat when asking',
  reuseActiveHint: 'When off, every Ask forks a new side chat.',
  reuseHint: 'When off, every Ask forks a new side chat.',
  settingsUnavailable: 'Host settings are unavailable; changes stay in this page only.',
  saveFailed: 'Could not save settings',
  createFailed: 'Could not create a side chat. Try again.',
  askFailed: 'Could not add the quote to the side chat.',
  close: 'Close',
  installHint: 'The official Side chat plugin is required',
  installAction: 'Install official plugin',
  installInstalling: 'Installing…',
  installActivating: 'Installed, activating…',
  installSuccess: 'Official Side chat plugin installed',
  installRestart: 'Installed/enabled; restart DSH if it does not appear',
  installFailed: 'Could not install the official Side chat plugin',
  installUnavailable: 'This profile cannot install it automatically; use Plugins to install the official Side chat plugin',
  installAlreadyEnabled: 'Installed and enabled; restart DSH if it does not appear',
  installVersionMismatch: 'The installed official plugin version does not match this DSH; update it in Plugins',
  installActivationTimeout: 'Installed/enabled, but the official plugin did not activate; restart DSH and retry',
  forkUnavailable: 'This conversation has no started turn to fork; send a message first, then try again.',
  forkBadSource: 'This conversation cannot start a side chat (subagent or side conversations are not valid sources).',
  workspaceAttachFailed: 'The side chat was created but could not join the current workspace.',
  sourceNotFound: 'The source conversation no longer exists; refresh and retry.',
  officialInactive: 'The official Side chat plugin is not active; enable it in Plugins or restart DSH.',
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

/** Dictionaries registered for every built-in locale, English-filled where untranslated. */
export const dictionaries: Readonly<Record<string, Dictionary>> = {
  zh,
  en,
  ja: en,
  es: en,
  fr: en,
  de: en,
  ru: en,
  pt: en,
}

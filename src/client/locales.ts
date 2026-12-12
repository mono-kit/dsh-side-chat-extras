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
  readonly ordinalsTitle: string
  readonly ordinalsHint: string
  readonly resetOrdinals: string
  readonly settingsUnavailable: string
  readonly saveFailed: string
  readonly createFailed: string
  readonly askFailed: string
  readonly close: string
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
  ordinalsTitle: '侧聊序号记录',
  ordinalsHint: '序号保存在 Host profile 中，刷新页面后仍会补最小空号。',
  resetOrdinals: '重置序号记录',
  settingsUnavailable: 'Host 设置服务当前不可用；修改只能保存在当前页面。',
  saveFailed: '设置保存失败',
  createFailed: '无法创建侧边对话，请稍后再试。',
  askFailed: '无法把引用写入侧聊。',
  close: '关闭',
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
  ordinalsTitle: 'Side chat numbering',
  ordinalsHint: 'The ordinal ledger is stored in the Host profile and survives a page refresh.',
  resetOrdinals: 'Reset numbering',
  settingsUnavailable: 'Host settings are unavailable; changes stay in this page only.',
  saveFailed: 'Could not save settings',
  createFailed: 'Could not create a side chat. Try again.',
  askFailed: 'Could not add the quote to the side chat.',
  close: 'Close',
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

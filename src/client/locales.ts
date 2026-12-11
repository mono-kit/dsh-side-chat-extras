/** Localized Start-page card copy for the side chat bundle. */

/** Client locale namespace of this bundle. */
export const NS = 'sideChatExtras'

/** One language's copy; the index signature is what the locale registry stores. */
export interface Dictionary extends Readonly<Record<string, string>> {
  readonly title: string
  readonly description: string
  readonly openFailed: string
  readonly shortcutNew: string
  readonly pendingTitle: string
  readonly pendingBody: string
}

/** Chinese copy. */
export const zh: Dictionary = {
  title: '侧边聊天',
  description: '新开一个侧边对话，在右侧栏继续',
  openFailed: '无法创建侧边对话，请稍后再试',
  shortcutNew: '新建侧边聊天',
  pendingTitle: '侧聊创建中…',
  pendingBody: '正在创建侧边对话…',
}

/** English copy; every other built-in locale falls back to it for now. */
export const en: Dictionary = {
  title: 'Side chat',
  description: 'Start a new side conversation in the right sidebar',
  openFailed: 'Could not start a side conversation. Try again later.',
  shortcutNew: 'New side chat',
  pendingTitle: 'Side chat…',
  pendingBody: 'Creating side conversation…',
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

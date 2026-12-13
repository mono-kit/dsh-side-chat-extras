/** The read-only keyboard command that starts a side conversation. */
import type { ShortcutCommandId, ShortcutPlatform } from '../../types.ts'

/**
 * The Web shortcut service only admits a small browser-safe set of editable
 * defaults; Command+; is not among them. Register the action as a fixed input
 * action instead, then handle the gesture directly.
 */
export const SIDE_CHAT_SHORTCUT_ID = 'sidechat.new' as ShortcutCommandId

/**
 * Keycap labels for the fixed action on one platform.
 * @param platform - receiving device platform.
 * @returns keycap labels matching DSH's presentation.
 */
export function shortcutKeysForPlatform(platform: ShortcutPlatform): readonly string[] {
  return platform === 'macos' ? ['⌘', ';'] : ['Ctrl', ';']
}

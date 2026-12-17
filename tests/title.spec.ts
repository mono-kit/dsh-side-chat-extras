/** Host-side recognition of the official side conversation default titles. */
import { describe, expect, it } from 'vitest'
import { SIDE_CHAT_TITLE_PATTERN } from '../src/title.ts'

describe('SIDE_CHAT_TITLE_PATTERN', () => {
  it('accepts the official labels, numbered suffixes, and legacy titles', () => {
    for (const title of [
      'Side conversation', 'Side conversation (1)', 'Side conversation (12)',
      '侧边对话', '侧边对话 (1)', 'サイド会話 (2)', 'Conversación lateral (1)',
      'Conversation latérale (2)', 'Seitengespräch (1)', 'Боковой разговор (2)',
      'Conversa lateral (1)', 'Side chat', 'Side chat 2', 'Side chat 12',
    ]) {
      expect(SIDE_CHAT_TITLE_PATTERN.test(title), title).toBe(true)
    }
  })

  it('rejects generated titles and lookalikes', () => {
    for (const title of [
      'My side conversation', 'Side conversation but longer', 'Side conversation (x)',
      'Side conversation (1) extra', 'Root (1)', 'Side chat 0 items', '',
    ]) {
      expect(SIDE_CHAT_TITLE_PATTERN.test(title), title).toBe(false)
    }
  })
})

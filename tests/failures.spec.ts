/** Creation errors map to the right localized message without losing unknown detail. */
import { describe, expect, it } from 'vitest'
import { sideChatFailureText } from '../src/client/feedback/failures.ts'

const t = (key: string): string => `[${key}]`

describe('sideChatFailureText', () => {
  it.each([
    ['session/fork-unavailable', 'forkUnavailable'],
    ['gateway/bad-request', 'forkBadSource'],
    ['session/workspace-attach-failed', 'workspaceAttachFailed'],
    ['session/not-found', 'sourceNotFound'],
    ['the official side conversation plugin is not active', 'officialInactive'],
  ] as const)('maps %s to %s', (code, key) => {
    expect(sideChatFailureText(new Error(`side chat: ${code}`), t)).toBe(`[${key}]`)
    expect(sideChatFailureText(code, t)).toBe(`[${key}]`)
  })

  it('keeps an unknown detail after removing the side-chat prefix', () => {
    expect(sideChatFailureText(new Error('side chat: gateway/timeout boom'), t))
      .toBe('[createFailed] (gateway/timeout boom)')
  })

  it('caps unknown detail at 180 characters', () => {
    const message = `side chat: ${'x'.repeat(220)}`
    const text = sideChatFailureText(new Error(message), t)
    expect(text).toBe(`[createFailed] (${'x'.repeat(180)})`)
  })
})

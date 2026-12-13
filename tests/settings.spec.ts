/** Browser settings mirror: Host read projection and serialized ordinal writes. */
import { describe, expect, it, vi } from 'vitest'
import { SideChatSettingsStore } from '../src/client/settings/store.ts'
import { SETTINGS_NAMESPACE } from '../src/settings-shared.ts'

/** Build a fake settings Remote over one mutable namespace value. */
function fakeRemote(initial: Record<string, unknown> = {}) {
  let value = { askInSideChat: true, reuseActiveSideChat: true, ordinals: {}, ...initial }
  let revision = 1
  const describe = vi.fn(async () => ({
    ok: true as const,
    value: { namespaces: [{ ns: SETTINGS_NAMESPACE, value, revision }] },
  }))
  const mutate = vi.fn(async (_ns: string, ops: readonly { op: 'set'; path: readonly string[]; value: unknown }[]) => {
    for (const op of ops) {
      const [head, child] = op.path
      if (head === undefined) continue
      if (child === undefined) (value as Record<string, unknown>)[head] = op.value
      else {
        const current = (value as Record<string, unknown>)[head]
        ;(value as Record<string, unknown>)[head] = { ...(current as object), [child]: op.value }
      }
    }
    revision += 1
    return { ok: true as const, value: { ns: SETTINGS_NAMESPACE, value, revision } }
  })
  return { remote: { describe, mutate }, describe, mutate }
}

describe('SideChatSettingsStore', () => {
  it('reads preferences and the persisted ordinal ledger from the Host', async () => {
    const { remote } = fakeRemote({ ordinals: { 'source-a': { 'child-1': 2 } } })
    const store = new SideChatSettingsStore()
    store.attach(remote)
    await store.load()
    expect(store.getSnapshot()).toMatchObject({
      status: 'ready',
      values: { askInSideChat: true, reuseActiveSideChat: true },
      ordinals: { 'source-a': { 'child-1': 2 } },
      revision: 1,
    })
    expect(store.ordinalsFor('source-a')).toEqual({ 'child-1': 2 })
  })

  it('writes a preference and an ordinal through the Remote', async () => {
    const { remote, mutate } = fakeRemote()
    const store = new SideChatSettingsStore()
    store.attach(remote)
    await store.load()
    store.setPreference('reuseActiveSideChat', false)
    store.setOrdinal('source-a', 'child-1', 2)
    await vi.waitFor(() => { expect(mutate).toHaveBeenCalledTimes(2) })
    expect(store.getSnapshot().values.reuseActiveSideChat).toBe(false)
    expect(store.ordinalsFor('source-a')).toEqual({ 'child-1': 2 })
    expect(mutate.mock.calls[0]?.[1]).toEqual([{ op: 'set', path: ['reuseActiveSideChat'], value: false }])
    expect(mutate.mock.calls[1]?.[1]).toEqual([{ op: 'set', path: ['ordinals', 'source-a'], value: { 'child-1': 2 } }])
  })

  it('reports unavailable when the Host has no matching namespace', async () => {
    const store = new SideChatSettingsStore()
    store.attach({
      describe: async () => ({ ok: true as const, value: { namespaces: [] } }),
      mutate: async () => ({ ok: true as const, value: { ns: 'x', value: {}, revision: 1 } }),
    })
    await store.load()
    expect(store.getSnapshot().status).toBe('unavailable')
  })
})

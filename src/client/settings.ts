/** Browser mirror of the profile-backed side-chat settings and ordinal ledger. */
import type { ClientContext } from './context.ts';
import {
  DEFAULT_SETTINGS, SETTINGS_NAMESPACE,
  type SideChatOrdinals, type SideChatPreferences,
} from '../settings-shared.ts';

/** Status of the Host settings mirror. */
export type SideChatSettingsStatus = 'loading' | 'ready' | 'unavailable' | 'error';

/** One immutable browser view of settings and the persisted ordinal ledger. */
export interface SideChatSettingsSnapshot {
  /** Mirror lifecycle. */
  readonly status: SideChatSettingsStatus
  /** Current preference values (defaults before the Host read lands). */
  readonly values: SideChatPreferences
  /** Persisted child ordinals, keyed by source then child Session. */
  readonly ordinals: SideChatOrdinals
  /** Revision read from the Host document, sent back with writes. */
  readonly revision: number | undefined
  /** Last read/write failure, when any. */
  readonly error: string | null
}

/** One path-addressed Host settings mutation. */
interface SettingsPathOp {
  readonly op: 'set'
  readonly path: readonly string[]
  readonly value: unknown
}

/** The subset of the generated settings Remote this bundle uses. */
interface SettingsRemote {
  describe(): Promise<{ readonly ok: true; readonly value: { readonly namespaces: readonly NamespaceView[] } } | { readonly ok: false; readonly error: { readonly message: string } }>
  mutate(ns: string, ops: readonly SettingsPathOp[], expectedRevision: number | undefined): Promise<{ readonly ok: true; readonly value: NamespaceView } | { readonly ok: false; readonly error: { readonly message: string } }>
}

/** One profile entry's redacted settings view. */
interface NamespaceView {
  readonly ns: string
  readonly value: unknown
  readonly revision: number
}

/** Whether a value is a plain record. */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Read persisted ordinals from one Host value object. */
function parseOrdinals(value: unknown): SideChatOrdinals {
  if (!isRecord(value)) return {}
  const ordinals: SideChatOrdinals = {}
  for (const [source, entries] of Object.entries(value)) {
    if (!isRecord(entries)) continue
    const numbers: Record<string, number> = {}
    for (const [child, raw] of Object.entries(entries)) {
      if (typeof raw === 'number' && Number.isInteger(raw) && raw > 0) numbers[child] = raw
    }
    if (Object.keys(numbers).length > 0) ordinals[source] = numbers
  }
  return ordinals
}

/** Merge the Host value object onto defaults. */
function parseValues(value: unknown): SideChatPreferences {
  const record = isRecord(value) ? value : {};
  return {
    askInSideChat: typeof record.askInSideChat === 'boolean' ? record.askInSideChat : DEFAULT_SETTINGS.askInSideChat,
    reuseActiveSideChat: typeof record.reuseActiveSideChat === 'boolean'
      ? record.reuseActiveSideChat : DEFAULT_SETTINGS.reuseActiveSideChat,
  };
}

/** Browser settings store; writes are optimistic and serialized through the Remote. */
export class SideChatSettingsStore {
  private remote: SettingsRemote | undefined
  private namespace = SETTINGS_NAMESPACE
  private attached = false
  private reading: Promise<void> | undefined
  private writing: Promise<void> = Promise.resolve()
  private snapshot: SideChatSettingsSnapshot = {
    status: 'loading', values: { ...DEFAULT_SETTINGS }, ordinals: {}, revision: undefined, error: null,
  }
  private readonly listeners = new Set<() => void>()

  /** Whether the Host settings Remote is attached. */
  get isAttached(): boolean { return this.attached }

  /** Current immutable snapshot. */
  readonly getSnapshot = (): SideChatSettingsSnapshot => this.snapshot

  /**
   * Subscribe to snapshot changes.
   * @param listener - change callback.
   * @returns unsubscribe.
   */
  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  /** Read one source Session's known ordinals. */
  ordinalsFor(sourceId: string): Readonly<Record<string, number>> {
    return this.snapshot.ordinals[sourceId] ?? {}
  }

  /**
   * Attach the generated settings Remote and start the initial read.
   * @param remote - `ctx.remote.settings`, or undefined when the namespace is absent.
   * @returns nothing.
   */
  attach(remote: unknown): void {
    if (this.attached) return
    this.attached = true
    this.remote = remote as SettingsRemote | undefined
    void this.load()
  }

  /** Re-read the Host document. */
  load(): Promise<void> {
    if (this.reading !== undefined) return this.reading
    const remote = this.remote
    if (remote === undefined) {
      this.patch({ status: 'unavailable', error: null })
      return Promise.resolve()
    }
    this.patch({ status: 'loading', error: null })
    this.reading = this.read(remote).finally(() => { this.reading = undefined })
    return this.reading
  }

  /**
   * Update one browser preference; persists to the Host document.
   * @param key - preference name.
   * @param value - next value.
   * @returns nothing.
   */
  setPreference<K extends keyof SideChatPreferences>(key: K, value: SideChatPreferences[K]): void {
    const values = { ...this.snapshot.values, [key]: value }
    this.patch({ values })
    this.enqueue([{ op: 'set', path: [key], value }])
  }

  /**
   * Persist the whole ordinal map of one source.
   * @param sourceId - source Session identity.
   * @param ordinals - child Session id → ordinal.
   * @returns nothing.
   */
  setSourceOrdinals(sourceId: string, ordinals: Readonly<Record<string, number>>): void {
    const next: SideChatOrdinals = { ...this.snapshot.ordinals }
    if (Object.keys(ordinals).length === 0) delete next[sourceId]
    else next[sourceId] = { ...ordinals }
    this.patch({ ordinals: next })
    this.enqueue([{ op: 'set', path: ['ordinals', sourceId], value: { ...ordinals } }])
  }

  /**
   * Persist one child ordinal without rewriting sibling sources.
   * @param sourceId - source Session identity.
   * @param childId - child Session identity.
   * @param ordinal - assigned one-based ordinal.
   * @returns nothing.
   */
  setOrdinal(sourceId: string, childId: string, ordinal: number): void {
    const entries = { ...this.ordinalsFor(sourceId), [childId]: ordinal }
    this.setSourceOrdinals(sourceId, entries)
  }

  /** Clear every persisted ordinal, allowing numbering to restart at 1. */
  resetOrdinals(): void {
    this.patch({ ordinals: {} });
    this.enqueue([{ op: 'set', path: ['ordinals'], value: {} }]);
  }

  /** Read the Host namespace and project its values. */
  private async read(remote: SettingsRemote): Promise<void> {
    try {
      const response = await remote.describe()
      if (!response.ok) {
        this.patch({ status: 'error', error: response.error.message })
        return
      }
      const view = response.value.namespaces.find(entry => entry.ns === SETTINGS_NAMESPACE)
        ?? response.value.namespaces.find(entry => isRecord(entry.value) && ('askInSideChat' in entry.value || 'ordinals' in entry.value))
      if (view === undefined) {
        this.patch({ status: 'unavailable', error: null })
        return
      }
      this.accept(view)
    } catch (error) {
      this.patch({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  }

  /** Apply one Host view to the mirror. */
  private accept(view: NamespaceView): void {
    this.namespace = view.ns
    this.snapshot = {
      status: 'ready',
      values: parseValues(view.value),
      ordinals: parseOrdinals(isRecord(view.value) ? view.value.ordinals : undefined),
      revision: view.revision,
      error: null,
    }
    this.notify()
  }

  /** Queue one serialized mutation. */
  private enqueue(ops: readonly SettingsPathOp[]): void {
    const remote = this.remote
    if (remote === undefined) return
    this.writing = this.writing.then(async () => {
      try {
        const response = await remote.mutate(this.namespace, ops, this.snapshot.revision)
        if (!response.ok) {
          this.patch({ error: response.error.message })
          await this.load()
          return
        }
        this.accept(response.value)
      } catch (error) {
        this.patch({ error: error instanceof Error ? error.message : String(error) })
      }
    })
  }

  /** Replace the snapshot fields and notify. */
  private patch(patch: Partial<SideChatSettingsSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch }
    this.notify()
  }

  /** Notify subscribers. */
  private notify(): void {
    for (const listener of [...this.listeners]) listener()
  }
}

/** Process-wide settings mirror shared by the settings page, Ask and numbering. */
export const sideChatSettings = new SideChatSettingsStore()

/** Extract the generated settings Remote from the client context for attachment. */
export function settingsRemoteOf(ctx: ClientContext): unknown {
  return ctx.remote.settings
}

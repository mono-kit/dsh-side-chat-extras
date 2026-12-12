/** Availability and in-flight state of the official side-chat plugin. */

/** Official package that provides the side-chat Remote and tab. */
export const OFFICIAL_PACKAGE = '@deepseek-ai/dsh-client-ui-sidechat'

/** Version this bundle's types and acceptance target; installation pins it. */
export const OFFICIAL_VERSION = '0.2.3-alpha.4'

/** Availability lifecycle shown by the fallback guide card. */
export type OfficialSideChatStatus = 'unknown' | 'missing' | 'available' | 'installing' | 'installed' | 'failed'

/** One observable availability snapshot. */
export interface OfficialSideChatSnapshot {
  /** Current lifecycle state. */
  readonly status: OfficialSideChatStatus
  /** Last installation failure, when any. */
  readonly error: string | null
}

/** Tiny observable store for the official plugin's availability. */
class OfficialSideChatStore {
  private snapshot: OfficialSideChatSnapshot = { status: 'unknown', error: null }
  private readonly listeners = new Set<() => void>()

  /** Current snapshot. */
  readonly getSnapshot = (): OfficialSideChatSnapshot => this.snapshot

  /**
   * Subscribe to availability changes.
   * @param listener - change callback.
   * @returns unsubscribe.
   */
  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  /** Reset for tests or a fresh connection. */
  reset(): void { this.set({ status: 'unknown', error: null }) }

  /** Mark the official Remote available. */
  markAvailable(): void { this.set({ status: 'available', error: null }) }

  /** Mark the official plugin absent after the startup wait. */
  markMissing(): void {
    const status = this.snapshot.status;
    if (status !== 'unknown' && status !== 'available') return;
    this.set({ status: 'missing', error: null });
  }

  /** Mark an explicit installation in flight. */
  beginInstall(): void { this.set({ status: 'installing', error: null }) }

  /** Mark installation accepted; activation may still be pending. */
  markInstalled(): void { this.set({ status: 'installed', error: null }) }

  /** Mark an installation or activation failure. */
  markFailed(error: string): void { this.set({ status: 'failed', error }) }

  /** Replace the snapshot and notify. */
  private set(snapshot: OfficialSideChatSnapshot): void {
    this.snapshot = snapshot
    for (const listener of [...this.listeners]) listener()
  }
}

/** Process-wide official-plugin availability store. */
export const officialSideChat = new OfficialSideChatStore()

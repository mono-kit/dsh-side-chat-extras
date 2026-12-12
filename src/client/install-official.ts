/** Explicit user-consented installation/activation of the official side-chat plugin. */
import type { ClientContext } from './context.ts';
import { sideChatNotices } from './notices.ts';
import {
  OFFICIAL_PACKAGE, OFFICIAL_VERSION, officialSideChat,
} from './official.ts';

/** Minimal Host plugin-manager surface used by the fallback card. */
interface PluginManagerRemote {
  listBundles(): Promise<Envelope<readonly BundleInfo[]>>
  setBundleEnabled(name: string, enabled: boolean): Promise<Envelope<ChangeOutcome>>
  installBundle(spec: string, options: {
    readonly expected: { readonly name: string; readonly version: string }
    readonly enabled: boolean
  }): Promise<Envelope<ChangeOutcome>>
}

/** Outcome fields this action reads from every change request. */
interface ChangeOutcome {
  readonly application?: 'applied' | 'restart-required' | 'overridden' | 'failed' | 'cancelled'
  readonly changed?: boolean
  readonly error?: { readonly message?: string }
}

/** Remote result envelope. */
type Envelope<T> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: { readonly message: string } }

/** The fields of one plugin-manager bundle row this action reads. */
interface BundleInfo {
  readonly name: string
  readonly installed: boolean
  readonly enabled: boolean
  readonly version?: string
  readonly installTarget?: { readonly spec: string; readonly version: string }
}

/** Wait this long for the official client Remote after a successful change. */
const ACTIVATION_WAIT_MS = 4500

/** Throw when a change was accepted as a request but failed to apply. */
function assertApplied(change: ChangeOutcome, fallback: string): boolean {
  const { application } = change
  if (application === 'failed' || application === 'overridden' || application === 'cancelled') {
    throw new Error(change.error?.message ?? fallback)
  }
  return application === 'restart-required'
}

/** Build a registry spec pinned to the catalog version; preseve local/git specs. */
function installSpecOf(bundle: BundleInfo | undefined, version: string): string {
  const raw = bundle?.installTarget?.spec ?? OFFICIAL_PACKAGE
  if (raw === OFFICIAL_PACKAGE) return `${OFFICIAL_PACKAGE}@${version}`
  if (raw.startsWith(`${OFFICIAL_PACKAGE}@`)) return raw
  return raw
}

/**
 * Install or enable the official side-chat bundle after the user clicks the
 * fallback card. Never runs during activation.
 * @param ctx - Client context carrying the plugin-manager Remote.
 * @param t - bundle translator for user-visible copy.
 * @returns completion of the installation/activation attempt.
 */
export async function installOfficialSideChat(ctx: ClientContext, t: (key: string) => string): Promise<void> {
  const read = ctx.get.bind(ctx) as (name: string) => unknown
  if (read('remote.sidechat') !== undefined) {
    officialSideChat.markAvailable()
    return
  }
  const manager = read('remote.pluginManager') as PluginManagerRemote | undefined
  if (manager === undefined) {
    officialSideChat.markFailed(t('installUnavailable'))
    sideChatNotices.show(t('installUnavailable'))
    return
  }
  sideChatNotices.dismiss()
  officialSideChat.beginInstall()
  try {
    const listed = await manager.listBundles()
    if (!listed.ok) throw new Error(listed.error.message)
    const bundle = listed.value.find(entry => entry.name === OFFICIAL_PACKAGE)
    let message: string
    if (bundle?.installed) {
      if (bundle.version !== undefined && bundle.version !== OFFICIAL_VERSION) {
        throw new Error(t('installVersionMismatch'))
      }
      // Installed: distinguish the missing enabled flag from an enabled bundle
      // whose Remote failed to activate.
      const enabled = await manager.setBundleEnabled(OFFICIAL_PACKAGE, true)
      if (!enabled.ok) throw new Error(enabled.error.message)
      const restart = assertApplied(enabled.value, t('installFailed'))
      message = bundle.enabled
        ? t('installAlreadyEnabled')
        : restart ? t('installRestart') : t('installSuccess')
    } else {
      const version = bundle?.installTarget?.version ?? OFFICIAL_VERSION
      const spec = installSpecOf(bundle, version)
      const result = await manager.installBundle(spec, {
        expected: { name: OFFICIAL_PACKAGE, version },
        enabled: true,
      })
      if (!result.ok) throw new Error(result.error.message)
      const restart = assertApplied(result.value, t('installFailed'))
      message = restart ? t('installRestart') : t('installSuccess')
    }
    officialSideChat.markInstalled()
    sideChatNotices.show(message)
    globalThis.setTimeout(() => {
      if (officialSideChat.getSnapshot().status !== 'installed') return
      officialSideChat.markFailed(t('installActivationTimeout'))
      sideChatNotices.show(t('installActivationTimeout'))
    }, ACTIVATION_WAIT_MS)
    return
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    officialSideChat.markFailed(message)
    sideChatNotices.show(t('installFailed'))
    ctx.logger?.warn(`side-chat: official plugin installation failed (${message})`)
  }
}

/** Explicit user-consented installation/activation of the official side-chat plugin. */
import type { ClientContext } from './context.ts';
import { sideChatNotices } from './notices.ts';
import {
  OFFICIAL_PACKAGE, OFFICIAL_VERSION, officialSideChat,
} from './official.ts';

/** Minimal Host plugin-manager surface used by the fallback card. */
interface PluginManagerRemote {
  listBundles(): Promise<Envelope<readonly BundleInfo[]>>
  setBundleEnabled(name: string, enabled: boolean): Promise<Envelope<{ readonly application?: string }>>
  installBundle(spec: string, options: {
    readonly expected: { readonly name: string; readonly version: string }
    readonly enabled: boolean
  }): Promise<Envelope<{ readonly application?: string }>>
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
      message = bundle.enabled
        ? t('installAlreadyEnabled')
        : enabled.value.application === 'restart-required' ? t('installRestart') : t('installSuccess')
    } else {
      const spec = bundle?.installTarget?.spec ?? OFFICIAL_PACKAGE
      const version = bundle?.installTarget?.version ?? OFFICIAL_VERSION
      const result = await manager.installBundle(spec, {
        expected: { name: OFFICIAL_PACKAGE, version },
        enabled: true,
      })
      if (!result.ok) throw new Error(result.error.message)
      message = result.value.application === 'restart-required' ? t('installRestart') : t('installSuccess')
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

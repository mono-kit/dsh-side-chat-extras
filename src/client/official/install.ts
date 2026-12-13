/** Explicit user-consented installation/activation of the official side-chat plugin. */
import type { ClientContext } from '../context.ts';
import { sideChatNotices } from '../feedback/notices.ts';
import {
  OFFICIAL_MIN_VERSION, OFFICIAL_PACKAGE, OFFICIAL_VERSION, officialSideChat, officialVersionAtLeast,
} from './state.ts';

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

/** The installation facts the bundle page renders for the official plugin. */
export interface OfficialSideChatStatus {
  /** Whether the plugin-manager Remote is available at all. */
  readonly manager: boolean
  readonly installed: boolean
  readonly enabled: boolean
  /** Whether the official Remote namespace is currently mounted. */
  readonly active: boolean
  readonly version?: string
  /** The version the Host catalog pairs with this DSH build. */
  readonly expected: string
  /** The minimum declared by the root version file. */
  readonly minimum: string
  /** Installed version equals the catalog's paired version. */
  readonly inSync: boolean
  readonly error?: string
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
 * Read the official bundle's install/enable/version state without changing it.
 * @param ctx - Client context carrying the plugin-manager Remote.
 * @returns the current status, including a missing-manager or list error.
 */
export async function inspectOfficialSideChat(ctx: ClientContext): Promise<OfficialSideChatStatus> {
  const read = ctx.get.bind(ctx) as (name: string) => unknown;
  const active = read('remote.sidechat') !== undefined;
  const manager = read('remote.pluginManager') as PluginManagerRemote | undefined;
  if (manager === undefined) {
    return { manager: false, installed: false, enabled: false, active, expected: OFFICIAL_VERSION, minimum: OFFICIAL_MIN_VERSION, inSync: false };
  }
  try {
    const listed = await manager.listBundles();
    if (!listed.ok) {
      return { manager: true, installed: false, enabled: false, active, expected: OFFICIAL_VERSION, minimum: OFFICIAL_MIN_VERSION, inSync: false, error: listed.error.message };
    }
    const bundle = listed.value.find(entry => entry.name === OFFICIAL_PACKAGE);
    const expected = bundle?.installTarget?.version ?? OFFICIAL_VERSION;
    const installed = bundle?.installed === true;
    const version = bundle?.version;
    return {
      manager: true,
      installed,
      enabled: bundle?.enabled === true,
      active,
      ...(version === undefined ? {} : { version }),
      expected,
      minimum: OFFICIAL_MIN_VERSION,
      inSync: installed && version === expected,
    };
  } catch (error) {
    return {
      manager: true, installed: false, enabled: false, active, expected: OFFICIAL_VERSION, minimum: OFFICIAL_MIN_VERSION, inSync: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Install or enable the official side-chat bundle after the user clicks the
 * fallback card. Never runs during activation.
 * @param ctx - Client context carrying the plugin-manager Remote.
 * @param t - bundle translator for user-visible copy.
 * @param options - `force` also installs when a namespace is already active.
 * @returns completion of the installation/activation attempt.
 */
export async function installOfficialSideChat(
  ctx: ClientContext,
  t: (key: string) => string,
  options: { readonly force?: boolean } = {},
): Promise<void> {
  const read = ctx.get.bind(ctx) as (name: string) => unknown
  if (!options.force && read('remote.sidechat') !== undefined) {
    officialSideChat.markAvailable()
    return
  }
  const manager = read('remote.pluginManager') as PluginManagerRemote | undefined
  if (manager === undefined) {
    officialSideChat.markFailed(t('installUnavailable'))
    sideChatNotices.show(t('installUnavailable'), undefined, 'error')
    return
  }
  sideChatNotices.dismiss()
  officialSideChat.beginInstall()
  try {
    const listed = await manager.listBundles()
    if (!listed.ok) throw new Error(listed.error.message)
    const bundle = listed.value.find(entry => entry.name === OFFICIAL_PACKAGE)
    const expected = bundle?.installTarget?.version ?? OFFICIAL_VERSION
    if (!officialVersionAtLeast(expected)) {
      const message = `${t('installBelowMinimum')} (>= ${OFFICIAL_MIN_VERSION})`
      officialSideChat.markFailed(message)
      sideChatNotices.show(message, undefined, 'error')
      return
    }
    const versionMismatch = bundle?.installed === true
      && bundle.version !== undefined && bundle.version !== expected
    let message: string
    let restart = false
    if (bundle?.installed !== true || versionMismatch) {
      const spec = installSpecOf(bundle, expected)
      const result = await manager.installBundle(spec, {
        expected: { name: OFFICIAL_PACKAGE, version: expected },
        enabled: true,
      })
      if (!result.ok) throw new Error(result.error.message)
      restart = assertApplied(result.value, t('installFailed'))
      message = restart ? t('installRestart') : t('installSuccess')
    } else {
      // Installed and in sync: distinguish disabled from an enabled bundle
      // whose Remote failed to activate.
      const enabled = await manager.setBundleEnabled(OFFICIAL_PACKAGE, true)
      if (!enabled.ok) throw new Error(enabled.error.message)
      restart = assertApplied(enabled.value, t('installFailed'))
      message = bundle.enabled
        ? t('installAlreadyEnabled')
        : restart ? t('installRestart') : t('installSuccess')
    }
    officialSideChat.markInstalled()
    sideChatNotices.show(message, undefined, restart ? 'neutral' : 'success')
    globalThis.setTimeout(() => {
      if (officialSideChat.getSnapshot().status !== 'installed') return
      officialSideChat.markFailed(t('installActivationTimeout'))
      sideChatNotices.show(t('installActivationTimeout'), undefined, 'error')
    }, ACTIVATION_WAIT_MS)
    return
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    officialSideChat.markFailed(message)
    sideChatNotices.show(t('installFailed'), undefined, 'error')
    ctx.logger?.warn(`side-chat: official plugin installation failed (${message})`)
  }
}

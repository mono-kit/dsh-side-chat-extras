/**
 * Structural view of the Client root this bundle uses.
 *
 * The bundle imports no Harness Client package for value identity: slots,
 * services and renderers arrive through the Cordis context and the browser
 * module table. Typing only the members read here keeps the bundle free of
 * build-time coupling to the monorepo's project references.
 */

/** Disposer returned by an effect registration. */
export type Disposer = () => void

/** A thenable activation that can also be disposed before it settles. */
export interface ScopedActivation extends PromiseLike<void> {
  dispose(): void | Promise<void>
}

/** Translator bound to one namespace. */
export interface Translate {
  (key: string): string
}

/** Client locale registry face. */
export interface LocaleService {
  register(namespace: string, locale: string, dictionary: Readonly<Record<string, string>>): Disposer
  bind(namespace: string): Translate
}

/** One slot registration; only the fields this bundle writes. */
export interface SlotRegistrationOptions {
  readonly name: string
  readonly key: string
  readonly locale?: string
  readonly inject?: unknown
}

/** Client slot registry face. */
export interface SlotsService {
  inject(key: string, callback: () => Disposer): Disposer
  register(options: SlotRegistrationOptions, component: unknown): Disposer
}

/** Right Sidebar resource placement options this bundle passes. */
export interface OpenResourceOptions {
  readonly kind?: string
}

/** Right Sidebar navigation face. */
export interface SidebarRightService {
  openResource(address: string, options?: OpenResourceOptions): void
  openResourceIn(sessionId: string, address: string, options?: OpenResourceOptions): void
}

/** Right Sidebar tab-type registry face. */
export interface SidebarRightTabsService {
  register(definition: Readonly<Record<string, unknown>>): Disposer
}

/** Remote namespaces this bundle reads; `sidechat` is mounted by the official plugin. */
export interface RemoteService {
  readonly sidechat?: import('../types.ts').SideChatRemote
}

/** Minimal logger face of a Cordis context. */
export interface Logger {
  warn(message: string): void
}

/** The Client root members this bundle reads. */
export interface ClientContext {
  readonly remote: RemoteService
  readonly slots: SlotsService
  readonly locale: LocaleService
  readonly sidebarRight: SidebarRightService
  readonly sidebarRightTabs: SidebarRightTabsService
  readonly sessions: import('../types.ts').SessionsService
  readonly logger?: Logger
  effect(callback: () => Disposer | void, label?: string): void
  inject(dependencies: readonly string[], callback: (scope: ClientContext) => void): ScopedActivation
}

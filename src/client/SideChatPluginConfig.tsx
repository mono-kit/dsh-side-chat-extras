/** Plugins-page row configuration: reuse the side-chat preference controls. */
import type { ReactElement } from 'react';
import type { PropsRuntime } from '../../types';
import { SideChatSettingsPage, type SideChatSettingsCopy } from './SideChatSettingsPage.tsx';
import css from './guide.module.css';
import type { SideChatSettingsStore } from './settings.ts';

/** Injected settings mirror and localized copy. */
export interface SideChatPluginConfigInjected {
  /** Persisted settings/ordinal mirror. */
  readonly store: SideChatSettingsStore;
  /** Copy shared with the General Interaction row, plus the summary line. */
  readonly copy: SideChatSettingsCopy & { readonly summary: string };
}

/** Runtime package-page props plus the injected configuration face. */
export type SideChatPluginConfigProps =
  PropsRuntime<'plugins.bundle.config'> & SideChatPluginConfigInjected;

/**
 * Render the full preference form on the bundle's Plugins page.
 * @param props - requested view, settings mirror and localized copy.
 * @returns the bundle configuration page.
 */
export function SideChatPluginConfig({ view, store, copy }: SideChatPluginConfigProps): ReactElement {
  if (view === 'summary') return <span>{copy.summary}</span>;
  return (
    <div>
      <p className={css.settingsIntro}>{copy.summary}</p>
      <SideChatSettingsPage store={store} copy={copy} />
    </div>
  );
}

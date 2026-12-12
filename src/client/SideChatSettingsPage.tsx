/** Settings section for Side chat extras preferences and the ordinal ledger. */
import { useSyncExternalStore, type ReactElement } from 'react';
import css from './guide.module.css';
import type { SideChatSettingsStore, SideChatSettingsSnapshot } from './settings.ts';

/** Localized copy injected by the registering plugin. */
export interface SideChatSettingsCopy {
  readonly title: string
  readonly intro: string
  readonly askEnabled: string
  readonly askHint: string
  readonly reuseActive: string
  readonly reuseHint: string
  readonly ordinalsTitle: string
  readonly ordinalsHint: string
  readonly resetOrdinals: string
  readonly unavailable: string
  readonly saveFailed: string
  readonly close: string
}

/** Props of the settings page: the surface leave action plus injected store/copy. */
export interface SideChatSettingsPageProps {
  readonly close: () => void
  readonly store: SideChatSettingsStore
  readonly copy: SideChatSettingsCopy
}

/**
 * Render the side-chat preferences and the reset action for persisted numbering.
 * @param props - settings surface leave action, mirror store and localized copy.
 * @returns the section content.
 */
export function SideChatSettingsPage({ close, store, copy }: SideChatSettingsPageProps): ReactElement {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const busy = snapshot.status === 'loading';
  const writable = snapshot.status === 'ready';
  const toggle = (key: 'askInSideChat' | 'reuseActiveSideChat', value: boolean): void => {
    store.setPreference(key, value);
  };
  return (
    <section className={css.settingsPage}>
      <header className={css.settingsHeader}>
        <h2 className={css.settingsTitle}>{copy.title}</h2>
        <p className={css.settingsIntro}>{copy.intro}</p>
      </header>
      <div className={css.settingsCard}>
        <SettingRow
          checked={snapshot.values.askInSideChat}
          disabled={!writable}
          label={copy.askEnabled}
          hint={copy.askHint}
          onChange={value => { toggle('askInSideChat', value); }}
        />
        <SettingRow
          checked={snapshot.values.reuseActiveSideChat}
          disabled={!writable}
          label={copy.reuseActive}
          hint={copy.reuseHint}
          onChange={value => { toggle('reuseActiveSideChat', value); }}
        />
      </div>
      <div className={css.settingsCard}>
        <div className={css.settingsHeader}>
          <h3 className={css.settingsSubtitle}>{copy.ordinalsTitle}</h3>
          <p className={css.settingsHint}>{copy.ordinalsHint}</p>
        </div>
        <div className={css.settingsActions}>
          <button type='button' className={css.settingsButton} disabled={!writable}
            onClick={() => { store.resetOrdinals(); }}>
            {copy.resetOrdinals}
          </button>
          <button type='button' className={css.settingsButton} onClick={close}>{copy.close}</button>
        </div>
      </div>
      {snapshot.status === 'unavailable' && <p className={css.settingsNotice}>{copy.unavailable}</p>}
      {snapshot.error !== null && (
        <p className={css.settingsError} role='alert'>{copy.saveFailed}: {snapshot.error}</p>
      )}
    </section>
  );
}

/** One labelled checkbox row. */
function SettingRow({
  checked, disabled, label, hint, onChange,
}: {
  readonly checked: boolean
  readonly disabled: boolean
  readonly label: string
  readonly hint: string
  readonly onChange: (value: boolean) => void
}): ReactElement {
  return (
    <label className={css.settingsRow}>
      <input type='checkbox' className={css.settingsCheckbox} checked={checked} disabled={disabled}
        onChange={event => { onChange(event.currentTarget.checked); }} />
      <span className={css.settingsText}>
        <span className={css.settingsLabel}>{label}</span>
        <span className={css.settingsHint}>{hint}</span>
      </span>
    </label>
  );
}

/** Keep the snapshot type referenced for declaration consumers. */
export type { SideChatSettingsSnapshot };

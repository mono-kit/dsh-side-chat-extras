/** Side chat preferences embedded in General → Interaction. */
import { useSyncExternalStore, type ReactElement } from 'react';
import css from './guide.module.css';
import type { SideChatSettingsStore, SideChatSettingsSnapshot } from './settings.ts';

/** Localized copy injected by the registering plugin. */
export interface SideChatSettingsCopy {
  readonly askEnabled: string
  readonly askHint: string
  readonly reuseActive: string
  readonly reuseHint: string
  readonly ordinalsTitle: string
  readonly ordinalsHint: string
  readonly resetOrdinals: string
  readonly unavailable: string
  readonly saveFailed: string
}

/** Props of the Interaction item: injected mirror and localized copy. */
export interface SideChatSettingsPageProps {
  readonly store: SideChatSettingsStore
  readonly copy: SideChatSettingsCopy
}

/**
 * Render the side-chat interaction preferences and the reset action.
 * @param props - settings mirror and localized copy.
 * @returns the rows appended to the Interaction group.
 */
export function SideChatSettingsPage({ store, copy }: SideChatSettingsPageProps): ReactElement {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const writable = snapshot.status === 'ready';
  const toggle = (key: 'askInSideChat' | 'reuseActiveSideChat', value: boolean): void => {
    store.setPreference(key, value);
  };
  return (
    <div className={css.generalSettings}>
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
      <div className={css.generalSubsection}>
        <div className={css.settingsText}>
          <span className={css.settingsLabel}>{copy.ordinalsTitle}</span>
          <span className={css.settingsHint}>{copy.ordinalsHint}</span>
        </div>
        <div className={css.settingsActions}>
          <button type='button' className={css.settingsButton} disabled={!writable}
            onClick={() => { store.resetOrdinals(); }}>
            {copy.resetOrdinals}
          </button>
        </div>
      </div>
      {snapshot.status === 'unavailable' && <p className={css.settingsNotice}>{copy.unavailable}</p>}
      {snapshot.error !== null && (
        <p className={css.settingsError} role='alert'>{copy.saveFailed}: {snapshot.error}</p>
      )}
    </div>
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

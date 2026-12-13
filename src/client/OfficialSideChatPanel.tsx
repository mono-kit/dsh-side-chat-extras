/** Plugins-page installation/version panel for the official side-chat plugin. */
import { useCallback, useEffect, useState, type ReactElement } from 'react';
import type { PropsRuntime } from '../../types';
import type { ClientContext } from './context.ts';
import css from './guide.module.css';
import {
  inspectOfficialSideChat, installOfficialSideChat, type OfficialSideChatStatus,
} from './install-official.ts';

/** Injected root context and bundle translator. */
export interface OfficialSideChatPanelInjected {
  /** Root Client context used for Remote/service reads. */
  readonly ctx: ClientContext;
  /** Bundle translator. */
  readonly t: (key: string) => string;
}

/** Runtime bundle-page props plus the injected panel face. */
export type OfficialSideChatPanelProps =
  PropsRuntime<'plugins.bundle.config'> & OfficialSideChatPanelInjected;

/** Status text for one official-plugin state. */
function statusText(status: OfficialSideChatStatus, t: (key: string) => string): string {
  if (!status.installed) return t('officialStatusNotInstalled');
  if (!status.enabled) return t('officialStatusDisabled');
  if (!status.inSync) return t('officialStatusMismatch');
  if (!status.active) return t('officialStatusPending');
  return t('officialStatusRunning');
}

/** Action label for the one stateful change the panel can perform. */
function actionText(status: OfficialSideChatStatus, t: (key: string) => string): string {
  if (!status.installed) return t('officialActionInstall');
  if (!status.enabled) return t('officialActionEnable');
  if (!status.inSync) return t('officialActionUpdate');
  if (!status.active) return t('officialActionActivate');
  return t('officialStatusRunning');
}

/**
 * Render the official plugin's version/install state on the bundle page.
 * @param props - requested view, root context and translator.
 * @returns the panel, or null for the unused summary view.
 */
export function OfficialSideChatPanel({ view, ctx, t }: OfficialSideChatPanelProps): ReactElement | null {
  const [status, setStatus] = useState<OfficialSideChatStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    try {
      setStatus(await inspectOfficialSideChat(ctx));
      setError(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [ctx]);

  useEffect(() => {
    let disposed = false;
    const run = (): void => { if (!disposed) void refresh(); };
    run();
    let off = (): void => {};
    try {
      off = ctx.remote.$on('plugin-manager/changed', run);
    } catch {
      // The slow poll below still covers a profile without the remote event.
    }
    const poll = window.setInterval(run, 5000);
    return () => {
      disposed = true;
      off();
      window.clearInterval(poll);
    };
  }, [ctx, refresh]);

  if (view === 'summary') return null;

  const unavailable = status?.manager === false || error !== null;
  const settled = status !== null && status.active && status.enabled && status.inSync;
  const label = status === null ? t('officialChecking') : unavailable ? t('officialManagerUnavailable') : actionText(status, t);
  const disabled = busy || status === null || unavailable || settled;

  const runAction = async (): Promise<void> => {
    setBusy(true);
    setError(null);
    try {
      await installOfficialSideChat(ctx, t, { force: true });
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className={css.officialPanel} aria-label={t('officialPanelTitle')}>
      <div className={css.officialPanelHead}>
        <div>
          <h4 className={css.officialPanelTitle}>{t('officialPanelTitle')}</h4>
          <p className={css.officialPanelHint}>{t('officialPanelHint')}</p>
        </div>
        <button type='button' className={css.officialRefresh} onClick={() => { void refresh(); }}>
          {t('officialActionRefresh')}
        </button>
      </div>
      <div className={css.officialRow}>
        <span className={css.officialLabel}>{t('officialExpectedVersion')}</span>
        <code className={css.officialValue}>{status?.expected ?? '…'}</code>
      </div>
      <div className={css.officialRow}>
        <span className={css.officialLabel}>{t('officialInstalledVersion')}</span>
        <code className={css.officialValue}>{status?.version ?? (status?.installed === false ? t('officialStatusNotInstalled') : '…')}</code>
      </div>
      <div className={css.officialRow}>
        <span className={css.officialLabel}>{t('officialStatus')}</span>
        <span className={settled ? css.officialStateOn : css.officialState}>{status === null ? t('officialChecking') : statusText(status, t)}</span>
      </div>
      {error === null ? null : <p className={css.settingsError} role='alert'>{error}</p>}
      {status?.error === undefined ? null : <p className={css.settingsError} role='alert'>{status.error}</p>}
      <div className={css.officialActions}>
        <button type='button' className={css.officialAction} disabled={disabled}
          onClick={() => { void runAction(); }}>
          {busy ? t('installInstalling') : label}
        </button>
      </div>
    </section>
  );
}

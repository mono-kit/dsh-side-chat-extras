/** Plugins-page installation/version panel for the official side-chat plugin. */
import { useCallback, useEffect, useState, type ReactElement } from 'react';
import {
  Button, IconCheckCircleOutlineRegular, IconWarningOutlineRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client';
import type { PropsRuntime } from '../../../types';
import type { ClientContext } from '../context.ts';
import { sideChatNotices } from './notices.ts';
import css from './panel.module.css';
import { officialSideChatGuide } from './guide-state.ts';
import {
  inspectOfficialSideChat, installOfficialSideChat, type OfficialSideChatStatus,
} from './install.ts';
import { OFFICIAL_MIN_VERSION, OFFICIAL_PACKAGE, officialVersionAtLeast } from './state.ts';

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
export function officialStatusText(status: OfficialSideChatStatus, t: (key: string) => string): string {
  if (!status.installed) return t('officialStatusNotInstalled');
  if (status.version !== undefined && !officialVersionAtLeast(status.version)) return t('officialStatusBelowMinimum');
  if (!status.inSync) return t('officialStatusMismatch');
  if (!status.enabled) return t('officialStatusDisabled');
  if (!status.active) return t('officialStatusPending');
  return t('officialStatusRunning');
}

/** Action label for the one stateful change the panel can perform. */
export function officialActionText(status: OfficialSideChatStatus, t: (key: string) => string): string {
  if (!status.installed) return t('officialActionInstall');
  if (!status.inSync) return t('officialActionUpdate');
  if (!status.enabled) return t('officialActionEnable');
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
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<'success' | 'error' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<{ ok: boolean; status?: OfficialSideChatStatus; error?: string }> => {
    try {
      const next = await inspectOfficialSideChat(ctx);
      setStatus(next);
      const managerError = next.manager ? next.error : null;
      setError(managerError ?? null);
      if (!next.manager) return { ok: false, error: t('officialManagerUnavailable') };
      if (next.error !== undefined) return { ok: false, error: next.error };
      return { ok: true, status: next };
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause);
      setError(message);
      return { ok: false, error: message };
    }
  }, [ctx, t]);

  useEffect(() => {
    let disposed = false;
    const run = (): void => { if (!disposed) void refresh(); };
    run();
    const offChanged = ctx.remote.$on('plugin-manager/changed', run);
    const offReset = ctx.on('connection/reset', run);
    return () => {
      disposed = true;
      offChanged();
      offReset();
    };
  }, [ctx, refresh]);

  if (view === 'summary') return null;

  const unavailable = status?.manager === false || error !== null;
  const settled = status !== null && status.active && status.enabled && status.inSync;
  const targetSupported = status === null || officialVersionAtLeast(status.expected);
  const label = status === null
    ? t('officialChecking')
    : unavailable
      ? t('officialManagerUnavailable')
      : targetSupported
        ? officialActionText(status, t)
        : t('officialStatusTargetBelowMinimum');
  const disabled = busy || status === null || unavailable || settled || !targetSupported;

  const runCheck = async (): Promise<void> => {
    setChecking(true);
    setCheckResult(null);
    try {
      const result = await refresh();
      if (result.ok && result.status !== undefined) {
        setCheckResult('success');
        sideChatNotices.show(
          `${t('officialCheckedSuccess')}: ${officialStatusText(result.status, t)}`,
          undefined,
          'success',
        );
      } else {
        setCheckResult('error');
        sideChatNotices.show(
          `${t('officialCheckedFailed')}: ${result.error ?? t('officialCheckedUnknownError')}`,
          undefined,
          'error',
        );
      }
    } finally {
      setChecking(false);
    }
  };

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
      <div className={css.officialHeader}>
        <div>
          <h3>
            {t('officialPanelTitle')}
            <code className={css.officialPackage}>{OFFICIAL_PACKAGE}</code>
          </h3>
          <p>{t('officialPanelHint')}</p>
        </div>
        <div className={css.officialCheckArea}>
          <Button size='sm' variant='outline' onClick={() => { officialSideChatGuide.open(); }}>
            {t('installGuideOpen')}
          </Button>
          <Button size='sm' variant='outline' disabled={checking} onClick={() => { void runCheck(); }}>
            {checking ? t('officialChecking') : t('officialActionRefresh')}
          </Button>
          {checkResult === null ? null : (
            <span className={checkResult === 'success' ? css.officialCheckSuccess : css.officialCheckError}
              role='status' aria-live='polite'>
              {checkResult === 'success'
                ? <IconCheckCircleOutlineRegular size={13} aria-hidden />
                : <IconWarningOutlineRegular size={13} aria-hidden />}
              {checkResult === 'success' ? t('officialCheckedSuccess') : t('officialCheckedFailed')}
            </span>
          )}
        </div>
      </div>
      <div className={css.officialCard}>
        <div className={css.officialRow}>
          <div className={css.officialRowMain}>
            <strong className={css.officialLabel}>{t('officialExpectedVersion')}</strong>
          </div>
          <code className={css.officialValue}>{status?.expected ?? '…'}</code>
        </div>
        <div className={css.officialRow}>
          <div className={css.officialRowMain}>
            <strong className={css.officialLabel}>{t('officialMinimumVersion')}</strong>
          </div>
          <code className={css.officialValue}>{OFFICIAL_MIN_VERSION}</code>
        </div>
        <div className={css.officialRow}>
          <div className={css.officialRowMain}>
            <strong className={css.officialLabel}>{t('officialInstalledVersion')}</strong>
          </div>
          <code className={css.officialValue}>
            {status?.version ?? (status?.installed === false ? t('officialStatusNotInstalled') : '…')}
          </code>
        </div>
        <div className={css.officialRow}>
          <div className={css.officialRowMain}>
            <strong className={css.officialLabel}>{t('officialStatus')}</strong>
            <span className={settled ? css.officialStateOn : css.officialState}>
              {status === null ? t('officialChecking') : officialStatusText(status, t)}
            </span>
          </div>
          <Button size='sm' variant={settled || unavailable ? 'outline' : 'primary'} disabled={disabled}
            onClick={() => { void runAction(); }}>
            {busy ? t('installInstalling') : label}
          </Button>
        </div>
        {error === null ? null : <p className={css.officialError} role='alert'>{error}</p>}
        {status?.error === undefined ? null : <p className={css.officialError} role='alert'>{status.error}</p>}
      </div>
    </section>
  );
}

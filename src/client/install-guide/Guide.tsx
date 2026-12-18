/** Step-by-step installation guide for the missing official Side chat plugin. */
import { useCallback, useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import {
  Button, IconCheckCircleOutlineRegular, IconWarningOutlineRegular, Modal,
} from '@deepseek-ai/dsh-client-ui-primitives/client';
import type { ClientContext } from '../context.ts';
import { officialActionText, officialStatusText } from './Panel.tsx';
import { inspectOfficialSideChat, installOfficialSideChat, type OfficialSideChatStatus } from './install.ts';
import { officialSideChatGuide } from './guide-state.ts';
import { OFFICIAL_PACKAGE, officialSideChat, officialVersionAtLeast } from './state.ts';
import css from './guide.module.css';

/** The cross-plugin navigation surface exposed by the Plugins UI. */
interface PluginNavigation {
  openBundle(packageName: string): void;
}

/** Root context and translator injected into this shell overlay entry. */
export interface OfficialSideChatGuideProps {
  readonly ctx: ClientContext;
  readonly t: (key: string) => string;
}

/** Get the optional Plugins navigation service without making it a hard dependency. */
function pluginNavigationOf(ctx: ClientContext): PluginNavigation | undefined {
  const read = ctx.get.bind(ctx) as (name: string) => unknown;
  const value = read('pluginNavigation');
  return value === undefined ? undefined : value as PluginNavigation;
}

/**
 * Pick a heading that names the action the current plugin state needs.
 * @param status - current inspected status, or null while loading.
 * @param t - localized copy helper.
 * @returns the guide heading.
 */
function guideHeading(status: OfficialSideChatStatus | null, t: (key: string) => string): string {
  if (status === null || !status.installed) return t('installGuideTitle');
  if ((status.version !== undefined && !officialVersionAtLeast(status.version)) || !status.inSync) return t('installGuideUpdateTitle');
  if (!status.enabled) return t('installGuideEnableTitle');
  if (!status.active) return t('installGuideActivateTitle');
  return t('installGuideReadyTitle');
}

/**
 * Render the official-plugin installation guide and keep it in step with
 * plugin-manager changes. The guide is only an overlay; it is opened by the
 * missing-plugin notice, the Plugins page panel, or both.
 * @param props - root context and localized copy helper.
 * @returns the modal while the guide is open, otherwise null.
 */
export function OfficialSideChatGuide({ ctx, t }: OfficialSideChatGuideProps): ReactElement | null {
  const open = useSyncExternalStore(officialSideChatGuide.subscribe, officialSideChatGuide.getSnapshot);
  const availability = useSyncExternalStore(officialSideChat.subscribe, officialSideChat.getSnapshot);
  const [status, setStatus] = useState<OfficialSideChatStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkResult, setCheckResult] = useState<'success' | 'error' | null>(null);

  const refresh = useCallback(async (): Promise<boolean> => {
    try {
      const next = await inspectOfficialSideChat(ctx);
      setStatus(next);
      const managerError = next.manager ? next.error : null;
      setError(managerError ?? null);
      return next.manager && next.error === undefined;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
      return false;
    }
  }, [ctx]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, ctx, refresh]);

  // A successful install can activate the official Remote without another
  // plugin-manager event; refresh the visible status when availability flips.
  useEffect(() => {
    if (open && availability.status === 'available') void refresh();
  }, [open, availability.status, refresh]);

  const close = useCallback((): void => { officialSideChatGuide.close(); }, []);

  const runCheck = async (): Promise<void> => {
    setChecking(true);
    setCheckResult(null);
    try {
      setCheckResult(await refresh() ? 'success' : 'error');
    } finally {
      setChecking(false);
    }
  };

  const runAction = async (): Promise<void> => {
    setBusy(true);
    setError(null);
    setCheckResult(null);
    try {
      await installOfficialSideChat(ctx, t, { force: true });
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  const unavailable = status?.manager === false || error !== null;
  const settled = status !== null && status.active && status.enabled && status.inSync;
  const targetSupported = status === null || officialVersionAtLeast(status.expected);
  const actionLabel = busy
    ? t('installInstalling')
    : status === null
      ? t('officialChecking')
      : unavailable
        ? t('officialManagerUnavailable')
        : targetSupported
          ? officialActionText(status, t)
          : t('officialStatusTargetBelowMinimum');
  const canAct = !busy && status !== null && !unavailable && targetSupported && !settled;
  const navigation = pluginNavigationOf(ctx);

  const canCheck = !checking && !busy
    && status !== null && status.installed && status.enabled && status.inSync;

  if (settled) {
    return (
      <Modal
        open
        title={t('installGuideReadyTitle')}
        closeLabel={t('installGuideClose')}
        onClose={close}
        description={t('installGuideReadyDescription')}
        className={css.guideDialog}
      >
        <div className={`${css.guideStatus} ${css.guideStatusReady}`} role="status">
          <span className={css.guideStatusIcon} aria-hidden="true">
            <IconCheckCircleOutlineRegular size={20} />
          </span>
          <div className={css.guideStatusText}>
            <strong>{t('officialStatusRunning')}</strong>
            <span className={css.guideVersion}>
              {t('officialInstalledVersion')}: {status.version ?? t('officialStatusNotInstalled')}
              {' · '}
              {t('officialExpectedVersion')}: {status.expected}
            </span>
          </div>
        </div>
        <div className={css.readyActions}>
          <Button size="sm" variant="primary" onClick={close}>{t('installGuideDone')}</Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open
      title={guideHeading(status, t)}
      closeLabel={t('installGuideClose')}
      onClose={close}
      description={t('installGuideIntro')}
      className={css.guideDialog}
    >
      <div className={css.guideStatus} role="status" aria-live="polite">
        <span className={css.guideStatusIcon} aria-hidden="true">
          <IconWarningOutlineRegular size={18} />
        </span>
        <div className={css.guideStatusText}>
          <span className={css.guideStatusLabel}>{t('officialStatus')}</span>
          <strong>{status === null ? t('officialChecking') : officialStatusText(status, t)}</strong>
          {status !== null && (
            <span className={css.guideVersion}>
              {t('officialInstalledVersion')}: {status.version ?? t('officialStatusNotInstalled')}
              {' · '}
              {t('officialExpectedVersion')}: {status.expected}
            </span>
          )}
        </div>
      </div>
      {error === null ? null : <p className={css.guideError} role="alert">{error}</p>}
      {status?.error === undefined ? null : <p className={css.guideError} role="alert">{status.error}</p>}
      <ol className={css.steps}>
        <li className={css.step}>
          <span className={css.stepNumber} aria-hidden="true">1</span>
          <div className={css.stepBody}>
            <div className={css.stepHead}>
              <strong className={css.stepTitle}>{t('installGuideStepInstall')}</strong>
              <Button size="sm" variant="primary" disabled={!canAct} onClick={() => { void runAction(); }}>
                {actionLabel}
              </Button>
            </div>
            <p className={css.stepDetail}>{t('installGuideStepInstallDetail')}</p>
          </div>
        </li>
        <li className={css.step}>
          <span className={css.stepNumber} aria-hidden="true">2</span>
          <div className={css.stepBody}>
            <div className={css.stepHead}>
              <strong className={css.stepTitle}>{t('installGuideStepActivate')}</strong>
              <Button size="sm" variant="outline" disabled={!canCheck} onClick={() => { void runCheck(); }}>
                {checking ? t('officialChecking') : t('officialActionRefresh')}
              </Button>
            </div>
            <p className={css.stepDetail}>{t('installGuideStepActivateDetail')}</p>
            {checkResult === null ? null : (
              <span className={checkResult === 'success' ? css.checkSuccess : css.checkError} role="status" aria-live="polite">
                {checkResult === 'success'
                  ? <IconCheckCircleOutlineRegular size={14} aria-hidden="true" />
                  : <IconWarningOutlineRegular size={14} aria-hidden="true" />}
                {checkResult === 'success' ? t('officialCheckedSuccess') : t('officialCheckedFailed')}
              </span>
            )}
          </div>
        </li>
      </ol>
      <details className={css.manual} open={unavailable || !targetSupported}>
        <summary className={css.manualSummary}>{t('installGuideManualToggle')}</summary>
        <div className={css.manualBody}>
          <p className={css.manualText}>{t('installGuideManual')}</p>
          {navigation === undefined ? null : (
            <Button size="sm" variant="outline" onClick={() => {
              close();
              navigation.openBundle(OFFICIAL_PACKAGE);
            }}>
              {t('installGuideOpenPlugins')}
            </Button>
          )}
        </div>
      </details>
    </Modal>
  );
}

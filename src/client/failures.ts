/** User-facing mapping for side-chat creation failures. */

/** Map one thrown creation error to a concise localized message. */
export function sideChatFailureText(error: unknown, t: (key: string) => string): string {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes('session/fork-unavailable')) return t('forkUnavailable');
  if (message.includes('gateway/bad-request')) return t('forkBadSource');
  if (message.includes('session/workspace-attach-failed')) return t('workspaceAttachFailed');
  if (message.includes('session/not-found')) return t('sourceNotFound');
  if (message.includes('official side conversation plugin is not active'))
    return t('officialInactive');
  // Show the underlying cause instead of a generic retry message; the logger
  // keeps the full stack.
  const detail = message.replace(/^side chat:\s*/u, '').slice(0, 180);
  return `${t('createFailed')} (${detail})`;
}

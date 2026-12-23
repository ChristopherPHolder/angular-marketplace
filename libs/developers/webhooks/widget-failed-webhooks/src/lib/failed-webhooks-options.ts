/** What a market can choose about this widget. */
export interface FailedWebhooksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_WEBHOOKS_DEFAULTS: FailedWebhooksOptions = {
  title: 'Failing webhooks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedWebhooksOptions(
  options: Partial<FailedWebhooksOptions> = {},
): FailedWebhooksOptions {
  const chosen = { ...FAILED_WEBHOOKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

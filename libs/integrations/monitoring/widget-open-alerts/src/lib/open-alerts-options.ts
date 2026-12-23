/** What a market can choose about this widget. */
export interface OpenAlertsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_ALERTS_DEFAULTS: OpenAlertsOptions = {
  title: 'Open alerts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenAlertsOptions(
  options: Partial<OpenAlertsOptions> = {},
): OpenAlertsOptions {
  const chosen = { ...OPEN_ALERTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

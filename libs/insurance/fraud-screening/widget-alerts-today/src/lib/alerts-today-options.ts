/** What a market can choose about this widget. */
export interface AlertsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ALERTS_TODAY_DEFAULTS: AlertsTodayOptions = {
  title: 'Fraud alerts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAlertsTodayOptions(
  options: Partial<AlertsTodayOptions> = {},
): AlertsTodayOptions {
  const chosen = { ...ALERTS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

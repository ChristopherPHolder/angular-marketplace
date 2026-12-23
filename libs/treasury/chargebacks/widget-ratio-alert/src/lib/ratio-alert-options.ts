/** What a market can choose about this widget. */
export interface RatioAlertOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATIO_ALERT_DEFAULTS: RatioAlertOptions = {
  title: 'Claims decided',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRatioAlertOptions(
  options: Partial<RatioAlertOptions> = {},
): RatioAlertOptions {
  return { ...RATIO_ALERT_DEFAULTS, ...options };
}

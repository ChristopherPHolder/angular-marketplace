/** What a market can choose about this widget. */
export interface RateAlertOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const RATE_ALERT_DEFAULTS: RateAlertOptions = {
  title: 'Rates on the move',
  text: 'A currency moved more than usual. Check the open amounts.',
  link: 'Check exposure',
  path: 'cross-border/exchange-risk',
  canClose: true,
};

/** Fills the gaps. */
export function readRateAlertOptions(
  options: Partial<RateAlertOptions> = {},
): RateAlertOptions {
  return { ...RATE_ALERT_DEFAULTS, ...options };
}

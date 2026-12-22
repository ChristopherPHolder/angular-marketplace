/** What a market can choose about this widget. */
export interface PriceAlertOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_ALERT_DEFAULTS: PriceAlertOptions = {
  title: 'Tell me when it gets cheaper',
  text: 'Name your price. We write to you once, on the day it costs that or less.',
  submit: 'Watch the price',
  thanks: 'We are watching it for you',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPriceAlertOptions(
  options: Partial<PriceAlertOptions> = {},
): PriceAlertOptions {
  return { ...PRICE_ALERT_DEFAULTS, ...options };
}

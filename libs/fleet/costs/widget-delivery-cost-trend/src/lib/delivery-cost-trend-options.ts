/** What a market can choose about this widget. */
export interface DeliveryCostTrendOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DELIVERY_COST_TREND_DEFAULTS: DeliveryCostTrendOptions = {
  title: 'Cost per delivery',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDeliveryCostTrendOptions(
  options: Partial<DeliveryCostTrendOptions> = {},
): DeliveryCostTrendOptions {
  return { ...DELIVERY_COST_TREND_DEFAULTS, ...options };
}

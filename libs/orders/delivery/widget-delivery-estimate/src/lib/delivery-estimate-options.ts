/** What a market can choose about this widget. */
export interface DeliveryEstimateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DELIVERY_ESTIMATE_DEFAULTS: DeliveryEstimateOptions = {
  title: 'Your next parcel',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDeliveryEstimateOptions(
  options: Partial<DeliveryEstimateOptions> = {},
): DeliveryEstimateOptions {
  return { ...DELIVERY_ESTIMATE_DEFAULTS, ...options };
}

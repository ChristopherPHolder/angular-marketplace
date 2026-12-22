/** What a market can choose about this widget. */
export interface OrderSummaryOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ORDER_SUMMARY_DEFAULTS: OrderSummaryOptions = {
  title: 'Your order',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readOrderSummaryOptions(
  options: Partial<OrderSummaryOptions> = {},
): OrderSummaryOptions {
  return { ...ORDER_SUMMARY_DEFAULTS, ...options };
}

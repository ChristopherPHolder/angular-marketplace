/** What a market can choose about this widget. */
export interface DeliveryProblemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DELIVERY_PROBLEMS_DEFAULTS: DeliveryProblemsOptions = {
  title: 'Delivery problems',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeliveryProblemsOptions(
  options: Partial<DeliveryProblemsOptions> = {},
): DeliveryProblemsOptions {
  const chosen = { ...DELIVERY_PROBLEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

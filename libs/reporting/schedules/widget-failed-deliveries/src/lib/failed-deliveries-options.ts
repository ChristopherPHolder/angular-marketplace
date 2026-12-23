/** What a market can choose about this widget. */
export interface FailedDeliveriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_DELIVERIES_DEFAULTS: FailedDeliveriesOptions = {
  title: 'Failed deliveries',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedDeliveriesOptions(
  options: Partial<FailedDeliveriesOptions> = {},
): FailedDeliveriesOptions {
  const chosen = { ...FAILED_DELIVERIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

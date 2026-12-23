/** What a market can choose about this widget. */
export interface LateDeliveriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATE_DELIVERIES_DEFAULTS: LateDeliveriesOptions = {
  title: 'Late deliveries',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLateDeliveriesOptions(
  options: Partial<LateDeliveriesOptions> = {},
): LateDeliveriesOptions {
  const chosen = { ...LATE_DELIVERIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

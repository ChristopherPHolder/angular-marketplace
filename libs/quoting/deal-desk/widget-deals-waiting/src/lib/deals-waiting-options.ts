/** What a market can choose about this widget. */
export interface DealsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEALS_WAITING_DEFAULTS: DealsWaitingOptions = {
  title: 'Deals to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDealsWaitingOptions(
  options: Partial<DealsWaitingOptions> = {},
): DealsWaitingOptions {
  const chosen = { ...DEALS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

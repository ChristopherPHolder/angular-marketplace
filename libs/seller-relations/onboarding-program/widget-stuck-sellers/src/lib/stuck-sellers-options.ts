/** What a market can choose about this widget. */
export interface StuckSellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STUCK_SELLERS_DEFAULTS: StuckSellersOptions = {
  title: 'Stuck sellers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStuckSellersOptions(
  options: Partial<StuckSellersOptions> = {},
): StuckSellersOptions {
  const chosen = { ...STUCK_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

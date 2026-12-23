/** What a market can choose about this widget. */
export interface PricesExpiringOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICES_EXPIRING_DEFAULTS: PricesExpiringOptions = {
  title: 'Prices that run out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPricesExpiringOptions(
  options: Partial<PricesExpiringOptions> = {},
): PricesExpiringOptions {
  const chosen = { ...PRICES_EXPIRING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

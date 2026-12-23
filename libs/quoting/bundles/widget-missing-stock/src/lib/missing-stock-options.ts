/** What a market can choose about this widget. */
export interface MissingStockOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_STOCK_DEFAULTS: MissingStockOptions = {
  title: 'Parts still in review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingStockOptions(
  options: Partial<MissingStockOptions> = {},
): MissingStockOptions {
  const chosen = { ...MISSING_STOCK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

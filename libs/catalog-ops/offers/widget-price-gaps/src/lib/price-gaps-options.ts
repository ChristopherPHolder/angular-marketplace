/** What a market can choose about this widget. */
export interface PriceGapsOptions {
  readonly title: string;
  readonly ours: number;
  readonly best: number;
}

export const PRICE_GAPS_DEFAULTS: PriceGapsOptions = {
  title: 'Price gap',
  ours: 110,
  best: 99,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPriceGapsOptions(
  options: Partial<PriceGapsOptions> = {},
): PriceGapsOptions {
  const chosen = { ...PRICE_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    ours: Math.min(100000, Math.max(1, chosen.ours)),
    best: Math.min(100000, Math.max(1, chosen.best)),
  };
}

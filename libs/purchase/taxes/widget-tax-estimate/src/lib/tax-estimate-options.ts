/** What a market can choose about this widget. */
export interface TaxEstimateOptions {
  readonly title: string;
  readonly price: number;
  readonly rate: number;
}

export const TAX_ESTIMATE_DEFAULTS: TaxEstimateOptions = {
  title: 'How much of it is tax?',
  price: 250,
  rate: 19,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTaxEstimateOptions(
  options: Partial<TaxEstimateOptions> = {},
): TaxEstimateOptions {
  const chosen = { ...TAX_ESTIMATE_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(5000, Math.max(10, chosen.price)),
    rate: Math.min(27, Math.max(0, chosen.rate)),
  };
}

/** What a market can choose about this widget. */
export interface PriceAdviceOptions {
  readonly title: string;
  readonly price: number;
  readonly cut: number;
  readonly fee: number;
}

export const PRICE_ADVICE_DEFAULTS: PriceAdviceOptions = {
  title: 'Price advice',
  price: 120,
  cut: 5,
  fee: 8,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPriceAdviceOptions(
  options: Partial<PriceAdviceOptions> = {},
): PriceAdviceOptions {
  const chosen = { ...PRICE_ADVICE_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(100000, Math.max(1, chosen.price)),
    cut: Math.min(50, Math.max(0, chosen.cut)),
    fee: Math.min(30, Math.max(0, chosen.fee)),
  };
}

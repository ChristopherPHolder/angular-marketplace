/** What a market can choose about this widget. */
export interface ProductsLiveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRODUCTS_LIVE_DEFAULTS: ProductsLiveOptions = {
  title: 'Listings by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readProductsLiveOptions(
  options: Partial<ProductsLiveOptions> = {},
): ProductsLiveOptions {
  const chosen = { ...PRODUCTS_LIVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface BestSellerOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_SELLER_DEFAULTS: BestSellerOptions = {
  title: 'Best selling cover',
  link: 'Open the product',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBestSellerOptions(
  options: Partial<BestSellerOptions> = {},
): BestSellerOptions {
  return { ...BEST_SELLER_DEFAULTS, ...options };
}

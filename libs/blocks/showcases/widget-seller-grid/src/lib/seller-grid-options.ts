/** What a market can choose about this widget. */
export interface SellerGridOptions {
  readonly title: string;
  readonly count: number;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SELLER_GRID_DEFAULTS: SellerGridOptions = {
  title: 'Who sells here',
  count: 6,
  link: 'listing/sellers/seller-directory',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSellerGridOptions(
  options: Partial<SellerGridOptions> = {},
): SellerGridOptions {
  const chosen = { ...SELLER_GRID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(12, Math.max(2, chosen.count)),
  };
}

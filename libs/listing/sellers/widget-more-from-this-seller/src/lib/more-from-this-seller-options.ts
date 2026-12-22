/** What a market can choose about this widget. */
export interface MoreFromThisSellerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MORE_FROM_THIS_SELLER_DEFAULTS: MoreFromThisSellerOptions = {
  title: 'More from this seller',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMoreFromThisSellerOptions(
  options: Partial<MoreFromThisSellerOptions> = {},
): MoreFromThisSellerOptions {
  const chosen = { ...MORE_FROM_THIS_SELLER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

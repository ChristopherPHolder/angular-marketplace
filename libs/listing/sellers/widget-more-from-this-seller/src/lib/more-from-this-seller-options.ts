/** What a market can choose about this widget. */
export interface MoreFromThisSellerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
  /** Whether the heading says how many there are. */
  readonly counted: boolean;
  /**
   * `with-chips` has a chip for every fact, and buttons. `photo-first` has a
   * large picture, and one line of facts.
   */
  readonly card: 'small' | 'with-chips' | 'photo-first';
}

export const MORE_FROM_THIS_SELLER_DEFAULTS: MoreFromThisSellerOptions = {
  title: 'More from this seller',
  count: 6,
  whenEmpty: 'hide',
  counted: false,
  card: 'small',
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

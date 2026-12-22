/** What a market can choose about this widget. */
export interface BidBoxOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BID_BOX_DEFAULTS: BidBoxOptions = {
  title: 'Your bid',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBidBoxOptions(
  options: Partial<BidBoxOptions> = {},
): BidBoxOptions {
  return { ...BID_BOX_DEFAULTS, ...options };
}

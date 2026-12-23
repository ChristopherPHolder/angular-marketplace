/** What a market can choose about this widget. */
export interface AuctionClockOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AUCTION_CLOCK_DEFAULTS: AuctionClockOptions = {
  title: 'Auction starts in',
  link: 'See the auction',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAuctionClockOptions(
  options: Partial<AuctionClockOptions> = {},
): AuctionClockOptions {
  return { ...AUCTION_CLOCK_DEFAULTS, ...options };
}

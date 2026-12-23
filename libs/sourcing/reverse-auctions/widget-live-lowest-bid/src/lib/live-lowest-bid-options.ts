/** What a market can choose about this widget. */
export interface LiveLowestBidOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_LOWEST_BID_DEFAULTS: LiveLowestBidOptions = {
  title: 'Lowest bids so far',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLiveLowestBidOptions(
  options: Partial<LiveLowestBidOptions> = {},
): LiveLowestBidOptions {
  const chosen = { ...LIVE_LOWEST_BID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

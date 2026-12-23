/** What a market can choose about this widget. */
export interface WinningOffersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WINNING_OFFERS_DEFAULTS: WinningOffersOptions = {
  title: 'Winning offers',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWinningOffersOptions(
  options: Partial<WinningOffersOptions> = {},
): WinningOffersOptions {
  const chosen = { ...WINNING_OFFERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

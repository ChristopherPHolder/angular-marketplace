/** What a market can choose about this widget. */
export interface BuyersToTellOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUYERS_TO_TELL_DEFAULTS: BuyersToTellOptions = {
  title: 'Buyers to tell',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBuyersToTellOptions(
  options: Partial<BuyersToTellOptions> = {},
): BuyersToTellOptions {
  const chosen = { ...BUYERS_TO_TELL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

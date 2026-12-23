/** What a market can choose about this widget. */
export interface FlaggedListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FLAGGED_LISTINGS_DEFAULTS: FlaggedListingsOptions = {
  title: 'Flagged listings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFlaggedListingsOptions(
  options: Partial<FlaggedListingsOptions> = {},
): FlaggedListingsOptions {
  const chosen = { ...FLAGGED_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

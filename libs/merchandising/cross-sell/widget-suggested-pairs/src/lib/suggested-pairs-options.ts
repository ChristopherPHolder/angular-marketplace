/** What a market can choose about this widget. */
export interface SuggestedPairsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUGGESTED_PAIRS_DEFAULTS: SuggestedPairsOptions = {
  title: 'Pairs to try',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSuggestedPairsOptions(
  options: Partial<SuggestedPairsOptions> = {},
): SuggestedPairsOptions {
  const chosen = { ...SUGGESTED_PAIRS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

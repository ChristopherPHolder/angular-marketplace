/** What a market can choose about this widget. */
export interface HitsToCheckOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HITS_TO_CHECK_DEFAULTS: HitsToCheckOptions = {
  title: 'Hits to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHitsToCheckOptions(
  options: Partial<HitsToCheckOptions> = {},
): HitsToCheckOptions {
  const chosen = { ...HITS_TO_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

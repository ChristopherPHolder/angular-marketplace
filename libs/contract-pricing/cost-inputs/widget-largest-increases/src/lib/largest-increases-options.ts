/** What a market can choose about this widget. */
export interface LargestIncreasesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LARGEST_INCREASES_DEFAULTS: LargestIncreasesOptions = {
  title: 'Offers from suppliers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLargestIncreasesOptions(
  options: Partial<LargestIncreasesOptions> = {},
): LargestIncreasesOptions {
  const chosen = { ...LARGEST_INCREASES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

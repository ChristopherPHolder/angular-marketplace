/** What a market can choose about this widget. */
export interface LargestSourceOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LARGEST_SOURCE_DEFAULTS: LargestSourceOptions = {
  title: 'Largest sources',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLargestSourceOptions(
  options: Partial<LargestSourceOptions> = {},
): LargestSourceOptions {
  const chosen = { ...LARGEST_SOURCE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

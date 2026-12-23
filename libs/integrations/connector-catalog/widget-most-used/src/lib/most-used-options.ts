/** What a market can choose about this widget. */
export interface MostUsedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MOST_USED_DEFAULTS: MostUsedOptions = {
  title: 'Most used',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMostUsedOptions(
  options: Partial<MostUsedOptions> = {},
): MostUsedOptions {
  const chosen = { ...MOST_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

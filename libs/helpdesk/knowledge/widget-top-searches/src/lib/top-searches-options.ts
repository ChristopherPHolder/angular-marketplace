/** What a market can choose about this widget. */
export interface TopSearchesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_SEARCHES_DEFAULTS: TopSearchesOptions = {
  title: 'What people read about',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopSearchesOptions(
  options: Partial<TopSearchesOptions> = {},
): TopSearchesOptions {
  const chosen = { ...TOP_SEARCHES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

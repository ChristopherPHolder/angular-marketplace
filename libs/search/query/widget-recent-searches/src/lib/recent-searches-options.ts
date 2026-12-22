/** What a market can choose about this widget. */
export interface RecentSearchesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_SEARCHES_DEFAULTS: RecentSearchesOptions = {
  title: 'You looked for',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRecentSearchesOptions(
  options: Partial<RecentSearchesOptions> = {},
): RecentSearchesOptions {
  return { ...RECENT_SEARCHES_DEFAULTS, ...options };
}

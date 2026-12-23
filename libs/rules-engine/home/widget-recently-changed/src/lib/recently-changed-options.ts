/** What a market can choose about this widget. */
export interface RecentlyChangedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENTLY_CHANGED_DEFAULTS: RecentlyChangedOptions = {
  title: 'Recently changed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentlyChangedOptions(
  options: Partial<RecentlyChangedOptions> = {},
): RecentlyChangedOptions {
  const chosen = { ...RECENTLY_CHANGED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

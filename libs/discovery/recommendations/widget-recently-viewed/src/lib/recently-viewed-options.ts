/** What a market can choose about this widget. */
export interface RecentlyViewedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENTLY_VIEWED_DEFAULTS: RecentlyViewedOptions = {
  title: 'You looked at these',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentlyViewedOptions(
  options: Partial<RecentlyViewedOptions> = {},
): RecentlyViewedOptions {
  const chosen = { ...RECENTLY_VIEWED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

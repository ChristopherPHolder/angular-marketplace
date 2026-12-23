/** What a market can choose about this widget. */
export interface RecentlyFiledOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENTLY_FILED_DEFAULTS: RecentlyFiledOptions = {
  title: 'Recently filed',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentlyFiledOptions(
  options: Partial<RecentlyFiledOptions> = {},
): RecentlyFiledOptions {
  const chosen = { ...RECENTLY_FILED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

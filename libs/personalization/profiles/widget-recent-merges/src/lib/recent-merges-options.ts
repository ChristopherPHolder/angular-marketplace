/** What a market can choose about this widget. */
export interface RecentMergesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_MERGES_DEFAULTS: RecentMergesOptions = {
  title: 'Recently changed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentMergesOptions(
  options: Partial<RecentMergesOptions> = {},
): RecentMergesOptions {
  const chosen = { ...RECENT_MERGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RecentChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_CHANGES_DEFAULTS: RecentChangesOptions = {
  title: 'Changes in review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentChangesOptions(
  options: Partial<RecentChangesOptions> = {},
): RecentChangesOptions {
  const chosen = { ...RECENT_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

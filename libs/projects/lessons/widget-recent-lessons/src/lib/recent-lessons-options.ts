/** What a market can choose about this widget. */
export interface RecentLessonsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_LESSONS_DEFAULTS: RecentLessonsOptions = {
  title: 'Recent lessons',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentLessonsOptions(
  options: Partial<RecentLessonsOptions> = {},
): RecentLessonsOptions {
  const chosen = { ...RECENT_LESSONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

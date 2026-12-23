/** What a market can choose about this widget. */
export interface ActivityFeedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVITY_FEED_DEFAULTS: ActivityFeedOptions = {
  title: 'What is happening',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActivityFeedOptions(
  options: Partial<ActivityFeedOptions> = {},
): ActivityFeedOptions {
  const chosen = { ...ACTIVITY_FEED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

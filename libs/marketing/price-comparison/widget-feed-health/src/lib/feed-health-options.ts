/** What a market can choose about this widget. */
export interface FeedHealthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEED_HEALTH_DEFAULTS: FeedHealthOptions = {
  title: 'Price feeds',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeedHealthOptions(
  options: Partial<FeedHealthOptions> = {},
): FeedHealthOptions {
  const chosen = { ...FEED_HEALTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

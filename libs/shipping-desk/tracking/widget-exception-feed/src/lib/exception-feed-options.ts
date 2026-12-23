/** What a market can choose about this widget. */
export interface ExceptionFeedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXCEPTION_FEED_DEFAULTS: ExceptionFeedOptions = {
  title: 'Exception feed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExceptionFeedOptions(
  options: Partial<ExceptionFeedOptions> = {},
): ExceptionFeedOptions {
  const chosen = { ...EXCEPTION_FEED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

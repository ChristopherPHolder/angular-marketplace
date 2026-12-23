/** What a market can choose about this widget. */
export interface PublishedThisWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PUBLISHED_THIS_WEEK_DEFAULTS: PublishedThisWeekOptions = {
  title: 'Just published',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPublishedThisWeekOptions(
  options: Partial<PublishedThisWeekOptions> = {},
): PublishedThisWeekOptions {
  const chosen = { ...PUBLISHED_THIS_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

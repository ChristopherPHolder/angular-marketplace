/** What a market can choose about this widget. */
export interface TopRepliesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_REPLIES_DEFAULTS: TopRepliesOptions = {
  title: 'Replies in use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopRepliesOptions(
  options: Partial<TopRepliesOptions> = {},
): TopRepliesOptions {
  const chosen = { ...TOP_REPLIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface NextPostsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_POSTS_DEFAULTS: NextPostsOptions = {
  title: 'Next to post',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextPostsOptions(
  options: Partial<NextPostsOptions> = {},
): NextPostsOptions {
  const chosen = { ...NEXT_POSTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

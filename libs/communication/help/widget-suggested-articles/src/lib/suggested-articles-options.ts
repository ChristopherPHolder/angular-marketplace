/** What a market can choose about this widget. */
export interface SuggestedArticlesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUGGESTED_ARTICLES_DEFAULTS: SuggestedArticlesOptions = {
  title: 'Read by many',
  count: 3,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSuggestedArticlesOptions(
  options: Partial<SuggestedArticlesOptions> = {},
): SuggestedArticlesOptions {
  const chosen = { ...SUGGESTED_ARTICLES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

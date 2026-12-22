/** What a market can choose about this widget. */
export interface TopSearchTermsOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_SEARCH_TERMS_DEFAULTS: TopSearchTermsOptions = {
  title: 'What people searched to find you',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopSearchTermsOptions(
  options: Partial<TopSearchTermsOptions> = {},
): TopSearchTermsOptions {
  const chosen = { ...TOP_SEARCH_TERMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

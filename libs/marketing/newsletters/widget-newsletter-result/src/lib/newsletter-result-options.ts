/** What a market can choose about this widget. */
export interface NewsletterResultOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEWSLETTER_RESULT_DEFAULTS: NewsletterResultOptions = {
  title: 'Latest newsletters',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewsletterResultOptions(
  options: Partial<NewsletterResultOptions> = {},
): NewsletterResultOptions {
  const chosen = { ...NEWSLETTER_RESULT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

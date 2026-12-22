/** What a market can choose about this widget. */
export interface NewsletterSignupOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const NEWSLETTER_SIGNUP_DEFAULTS: NewsletterSignupOptions = {
  title: 'The best of the week, on Fridays',
  text: 'Ten things worth a look, chosen by people. One e-mail a week, and one click to stop it.',
  submit: 'Send it to me',
  thanks: 'Have a look in your inbox to confirm it',
};

/** Fills the gaps. */
export function readNewsletterSignupOptions(
  options: Partial<NewsletterSignupOptions> = {},
): NewsletterSignupOptions {
  return { ...NEWSLETTER_SIGNUP_DEFAULTS, ...options };
}

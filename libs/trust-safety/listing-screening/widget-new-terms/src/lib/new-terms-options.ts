/** What a market can choose about this widget. */
export interface NewTermsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_TERMS_DEFAULTS: NewTermsOptions = {
  title: 'New screening terms',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewTermsOptions(
  options: Partial<NewTermsOptions> = {},
): NewTermsOptions {
  const chosen = { ...NEW_TERMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

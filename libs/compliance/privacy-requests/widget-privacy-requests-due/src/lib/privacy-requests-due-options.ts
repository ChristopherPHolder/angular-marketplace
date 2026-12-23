/** What a market can choose about this widget. */
export interface PrivacyRequestsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRIVACY_REQUESTS_DUE_DEFAULTS: PrivacyRequestsDueOptions = {
  title: 'Privacy requests due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPrivacyRequestsDueOptions(
  options: Partial<PrivacyRequestsDueOptions> = {},
): PrivacyRequestsDueOptions {
  const chosen = { ...PRIVACY_REQUESTS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

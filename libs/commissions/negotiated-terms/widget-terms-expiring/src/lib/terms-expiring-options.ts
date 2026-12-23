/** What a market can choose about this widget. */
export interface TermsExpiringOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TERMS_EXPIRING_DEFAULTS: TermsExpiringOptions = {
  title: 'Terms expiring',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTermsExpiringOptions(
  options: Partial<TermsExpiringOptions> = {},
): TermsExpiringOptions {
  const chosen = { ...TERMS_EXPIRING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

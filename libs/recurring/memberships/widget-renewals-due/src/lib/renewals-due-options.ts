/** What a market can choose about this widget. */
export interface RenewalsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RENEWALS_DUE_DEFAULTS: RenewalsDueOptions = {
  title: 'Plans being renewed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRenewalsDueOptions(
  options: Partial<RenewalsDueOptions> = {},
): RenewalsDueOptions {
  const chosen = { ...RENEWALS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RenewalsDueOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RENEWALS_DUE_DEFAULTS: RenewalsDueOptions = {
  title: 'Next renewal',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRenewalsDueOptions(
  options: Partial<RenewalsDueOptions> = {},
): RenewalsDueOptions {
  return { ...RENEWALS_DUE_DEFAULTS, ...options };
}

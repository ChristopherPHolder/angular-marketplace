/** What a market can choose about this widget. */
export interface ExpiringInsuranceOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_INSURANCE_DEFAULTS: ExpiringInsuranceOptions = {
  title: 'Next contract ending',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringInsuranceOptions(
  options: Partial<ExpiringInsuranceOptions> = {},
): ExpiringInsuranceOptions {
  return { ...EXPIRING_INSURANCE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface LicencesExpiringOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LICENCES_EXPIRING_DEFAULTS: LicencesExpiringOptions = {
  title: 'Next licence to expire',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLicencesExpiringOptions(
  options: Partial<LicencesExpiringOptions> = {},
): LicencesExpiringOptions {
  return { ...LICENCES_EXPIRING_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface LicenceCheckOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LICENCE_CHECK_DEFAULTS: LicenceCheckOptions = {
  title: 'Licences',
  attribute: 'licence-facts',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readLicenceCheckOptions(
  options: Partial<LicenceCheckOptions> = {},
): LicenceCheckOptions {
  return { ...LICENCE_CHECK_DEFAULTS, ...options };
}

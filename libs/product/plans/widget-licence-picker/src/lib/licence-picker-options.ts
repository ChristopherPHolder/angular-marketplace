/** What a market can choose about this widget. */
export interface LicencePickerOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LICENCE_PICKER_DEFAULTS: LicencePickerOptions = {
  title: 'Choose a licence',
  attribute: 'licences',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readLicencePickerOptions(
  options: Partial<LicencePickerOptions> = {},
): LicencePickerOptions {
  return { ...LICENCE_PICKER_DEFAULTS, ...options };
}

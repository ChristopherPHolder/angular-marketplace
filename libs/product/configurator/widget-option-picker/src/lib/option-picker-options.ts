/** What a market can choose about this widget. */
export interface OptionPickerOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPTION_PICKER_DEFAULTS: OptionPickerOptions = {
  title: 'Choose a version',
  attribute: 'versions',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readOptionPickerOptions(
  options: Partial<OptionPickerOptions> = {},
): OptionPickerOptions {
  return { ...OPTION_PICKER_DEFAULTS, ...options };
}

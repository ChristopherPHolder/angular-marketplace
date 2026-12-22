/** What a market can choose about this widget. */
export interface VariantPickerOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VARIANT_PICKER_DEFAULTS: VariantPickerOptions = {
  title: 'Choose yours',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readVariantPickerOptions(
  options: Partial<VariantPickerOptions> = {},
): VariantPickerOptions {
  return { ...VARIANT_PICKER_DEFAULTS, ...options };
}

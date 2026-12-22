/** What a market can choose about this widget. */
export interface VariantPickerOptions {
  readonly title: string;
}

export const VARIANT_PICKER_DEFAULTS: VariantPickerOptions = {
  title: 'Choose yours',
};

/** Fills the gaps. */
export function readVariantPickerOptions(
  options: Partial<VariantPickerOptions> = {},
): VariantPickerOptions {
  return { ...VARIANT_PICKER_DEFAULTS, ...options };
}

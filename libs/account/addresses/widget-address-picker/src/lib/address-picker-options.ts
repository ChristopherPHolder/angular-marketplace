/** What a market can choose about this widget. */
export interface AddressPickerOptions {
  readonly title: string;
  /** The form it fills in, by the name its draft is kept under. */
  readonly form: string;
}

export const ADDRESS_PICKER_DEFAULTS: AddressPickerOptions = {
  title: 'Send it to',
  form: 'purchase/checkout/checkout',
};

/** Fills the gaps. */
export function readAddressPickerOptions(
  options: Partial<AddressPickerOptions> = {},
): AddressPickerOptions {
  return { ...ADDRESS_PICKER_DEFAULTS, ...options };
}

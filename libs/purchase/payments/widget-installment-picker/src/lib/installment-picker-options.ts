/** What a market can choose about this widget. */
export interface InstallmentPickerOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const INSTALLMENT_PICKER_DEFAULTS: InstallmentPickerOptions = {
  title: 'Pay in parts',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readInstallmentPickerOptions(
  options: Partial<InstallmentPickerOptions> = {},
): InstallmentPickerOptions {
  return { ...INSTALLMENT_PICKER_DEFAULTS, ...options };
}

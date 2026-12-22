/** What a market can choose about this widget. */
export interface VoucherFieldOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const VOUCHER_FIELD_DEFAULTS: VoucherFieldOptions = {
  title: 'Do you have a code?',
  text: 'One code for each order. It counts for everything that isn’t reduced already.',
  submit: 'Use it',
  thanks: 'It works. The checkout shows what you save',
};

/** Fills the gaps. */
export function readVoucherFieldOptions(
  options: Partial<VoucherFieldOptions> = {},
): VoucherFieldOptions {
  return { ...VOUCHER_FIELD_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface BillsDueOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BILLS_DUE_DEFAULTS: BillsDueOptions = {
  title: 'Bills to pay',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBillsDueOptions(
  options: Partial<BillsDueOptions> = {},
): BillsDueOptions {
  return { ...BILLS_DUE_DEFAULTS, ...options };
}

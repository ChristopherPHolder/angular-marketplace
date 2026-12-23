/** What a market can choose about this widget. */
export interface SupplierScoreOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUPPLIER_SCORE_DEFAULTS: SupplierScoreOptions = {
  title: 'On time, by supplier',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSupplierScoreOptions(
  options: Partial<SupplierScoreOptions> = {},
): SupplierScoreOptions {
  return { ...SUPPLIER_SCORE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface FailingSupplierOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILING_SUPPLIER_DEFAULTS: FailingSupplierOptions = {
  title: 'Failing suppliers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailingSupplierOptions(
  options: Partial<FailingSupplierOptions> = {},
): FailingSupplierOptions {
  const chosen = { ...FAILING_SUPPLIER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

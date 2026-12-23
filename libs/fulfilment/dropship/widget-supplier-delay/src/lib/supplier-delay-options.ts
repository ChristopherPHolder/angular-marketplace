/** What a market can choose about this widget. */
export interface SupplierDelayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUPPLIER_DELAY_DEFAULTS: SupplierDelayOptions = {
  title: 'Suppliers by delivery days',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSupplierDelayOptions(
  options: Partial<SupplierDelayOptions> = {},
): SupplierDelayOptions {
  return { ...SUPPLIER_DELAY_DEFAULTS, ...options };
}

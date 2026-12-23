/** What a market can choose about this widget. */
export interface SupplierCardOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUPPLIER_CARD_DEFAULTS: SupplierCardOptions = {
  title: 'Supplier in focus',
  link: 'All suppliers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSupplierCardOptions(
  options: Partial<SupplierCardOptions> = {},
): SupplierCardOptions {
  return { ...SUPPLIER_CARD_DEFAULTS, ...options };
}

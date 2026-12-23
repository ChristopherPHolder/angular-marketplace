/** What a market can choose about this widget. */
export interface StoreSalesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STORE_SALES_DEFAULTS: StoreSalesOptions = {
  title: 'Sales by way of delivery',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readStoreSalesOptions(
  options: Partial<StoreSalesOptions> = {},
): StoreSalesOptions {
  return { ...STORE_SALES_DEFAULTS, ...options };
}

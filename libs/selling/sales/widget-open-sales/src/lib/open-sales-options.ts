/** What a market can choose about this widget. */
export interface OpenSalesOptions {
  readonly title: string;
  readonly most: number;
}

export const OPEN_SALES_DEFAULTS: OpenSalesOptions = {
  title: 'To pack next',
  most: 4,
};

/** Fills the gaps. */
export function readOpenSalesOptions(
  options: Partial<OpenSalesOptions> = {},
): OpenSalesOptions {
  return { ...OPEN_SALES_DEFAULTS, ...options };
}

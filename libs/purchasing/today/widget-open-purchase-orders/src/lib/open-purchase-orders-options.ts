/** What a market can choose about this widget. */
export interface OpenPurchaseOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_PURCHASE_ORDERS_DEFAULTS: OpenPurchaseOrdersOptions = {
  title: 'Open purchase orders',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenPurchaseOrdersOptions(
  options: Partial<OpenPurchaseOrdersOptions> = {},
): OpenPurchaseOrdersOptions {
  const chosen = { ...OPEN_PURCHASE_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

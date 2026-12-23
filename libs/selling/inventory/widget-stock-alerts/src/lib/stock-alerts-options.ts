/** What a market can choose about this widget. */
export interface StockAlertsOptions {
  readonly title: string;
  /** From how many pieces on it warns. */
  readonly atMost: number;
  /** How many listings it shows. */
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_ALERTS_DEFAULTS: StockAlertsOptions = {
  title: 'Running out',
  atMost: 2,
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readStockAlertsOptions(
  options: Partial<StockAlertsOptions> = {},
): StockAlertsOptions {
  return { ...STOCK_ALERTS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface IncomingStockOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INCOMING_STOCK_DEFAULTS: IncomingStockOptions = {
  title: 'Incoming stock',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readIncomingStockOptions(
  options: Partial<IncomingStockOptions> = {},
): IncomingStockOptions {
  const chosen = { ...INCOMING_STOCK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

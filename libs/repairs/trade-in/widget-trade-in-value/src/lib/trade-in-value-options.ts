/** What a market can choose about this widget. */
export interface TradeInValueOptions {
  readonly title: string;
  readonly price: number;
  readonly years: number;
  readonly condition: number;
}

export const TRADE_IN_VALUE_DEFAULTS: TradeInValueOptions = {
  title: 'What can you get for it?',
  price: 400,
  years: 2,
  condition: 80,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTradeInValueOptions(
  options: Partial<TradeInValueOptions> = {},
): TradeInValueOptions {
  const chosen = { ...TRADE_IN_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(5000, Math.max(20, chosen.price)),
    years: Math.min(15, Math.max(0, chosen.years)),
    condition: Math.min(100, Math.max(20, chosen.condition)),
  };
}

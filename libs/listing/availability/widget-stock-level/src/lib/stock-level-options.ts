/** One level, and what it means. */
export interface StockLevelLevel {
  readonly name: string;
  readonly text: string;
  readonly from: number;
}

/** What a market can choose about this widget. */
export interface StockLevelOptions {
  readonly title: string;
  readonly levels: readonly StockLevelLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_LEVEL_DEFAULTS: StockLevelOptions = {
  title: 'Availability',
  levels: [
    {
      name: 'Sold out',
      text: 'Sellers often get more. Save it, and we tell you',
      from: 0,
    },
    {
      name: 'Almost gone',
      text: 'There are only a few left',
      from: 1,
    },
    {
      name: 'Available',
      text: 'Ready to be sent',
      from: 5,
    },
    {
      name: 'Plenty',
      text: 'Enough for everybody',
      from: 25,
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStockLevelOptions(
  options: Partial<StockLevelOptions> = {},
): StockLevelOptions {
  return { ...STOCK_LEVEL_DEFAULTS, ...options };
}
